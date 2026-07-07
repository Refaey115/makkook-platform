"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { loadAssessment, contentVersion, scoreForChoice } from "@/lib/content";
import { loadScoringConfig } from "@/lib/config";
import { scoreSession } from "@/lib/scoring/score";

// The candidate flow is server-authoritative (spec §4.4, §9): scoring, section
// deadlines, and ordering all live here; the client is never trusted.

const clamp = (ms: number, maxMs: number) => Math.max(0, Math.min(ms, maxMs));

const InfoZ = z.object({
  roleKey: z.string(),
  fullName: z.string().min(1).max(120),
  email: z.string().email(),
  phone: z.string().max(40).optional().or(z.literal("")),
});

/** Consent + basic info → create Candidate + Session, then enter the runner. */
export async function startAssessment(raw: z.infer<typeof InfoZ>): Promise<void> {
  const input = InfoZ.parse(raw);
  const role = await prisma.role.findUnique({ where: { key: input.roleKey } });
  if (!role || !role.active) throw new Error("This role is not currently available.");

  const assessment = loadAssessment(input.roleKey);
  const firstLimit = assessment.sections[0]?.time_limit_seconds ?? 600;
  const now = Date.now();

  const candidate = await prisma.candidate.create({
    data: {
      fullName: input.fullName,
      email: input.email,
      phone: input.phone || null,
      roleKey: input.roleKey,
      consent: { acceptedAt: new Date().toISOString(), retentionMonths: 24 },
    },
  });

  const session = await prisma.session.create({
    data: {
      candidateId: candidate.id,
      contentVersion: contentVersion(assessment),
      currentSection: 0,
      telemetry: {
        events: { tab_switch_count: 0, focus_loss_events: 0, paste_events: 0, answer_change_before_submit: 0 },
        sections: [{ index: 0, servedAt: now, deadline: now + firstLimit * 1000 }],
      },
    },
  });

  redirect(`/candidate/session/${session.id}`);
}

const SubmitZ = z.object({
  sessionId: z.string(),
  sectionIndex: z.number().int().nonnegative(),
  answers: z.array(z.object({ itemId: z.string(), optionId: z.string(), responseTimeMs: z.number().int().nonnegative() })),
  telemetry: z.object({
    tab_switch_count: z.number().int().nonnegative(),
    focus_loss_events: z.number().int().nonnegative(),
    paste_events: z.number().int().nonnegative(),
    answer_change_before_submit: z.number().int().nonnegative(),
  }),
});

/** Persist a section's answers (server-scored), advance, and finalize on last. */
export async function submitSection(raw: z.infer<typeof SubmitZ>): Promise<{ done: boolean }> {
  const input = SubmitZ.parse(raw);
  const session = await prisma.session.findUnique({ where: { id: input.sessionId }, include: { candidate: true } });
  if (!session || session.status !== "started") throw new Error("Session is not active.");
  // No back-navigation / no replay: you can only submit the current section (§4.4).
  if (input.sectionIndex !== session.currentSection) throw new Error("Section out of order.");

  const assessment = loadAssessment(session.candidate.roleKey);
  const section = assessment.sections[input.sectionIndex];
  if (!section) throw new Error("Unknown section.");
  const maxMs = section.time_limit_seconds * 1000;

  // Server computes each score from the answer key (never trust the client, §4.4).
  for (const a of input.answers) {
    const item = section.items.find((i) => i.item_id === a.itemId);
    if (!item) continue;
    const rawScore = scoreForChoice(item, a.optionId);
    await prisma.response.upsert({
      where: { sessionId_itemId: { sessionId: session.id, itemId: a.itemId } },
      update: { chosenOption: a.optionId, rawScore, responseTimeMs: clamp(a.responseTimeMs, maxMs) },
      create: {
        sessionId: session.id,
        itemId: a.itemId,
        sectionId: section.section_id,
        chosenOption: a.optionId,
        rawScore,
        responseTimeMs: clamp(a.responseTimeMs, maxMs),
      },
    });
  }

  // Accumulate telemetry (client-reported behavioural signals).
  const tel = (session.telemetry as Record<string, unknown>) ?? {};
  const ev = (tel.events as Record<string, number>) ?? {};
  tel.events = {
    tab_switch_count: (ev.tab_switch_count ?? 0) + input.telemetry.tab_switch_count,
    focus_loss_events: (ev.focus_loss_events ?? 0) + input.telemetry.focus_loss_events,
    paste_events: (ev.paste_events ?? 0) + input.telemetry.paste_events,
    answer_change_before_submit: (ev.answer_change_before_submit ?? 0) + input.telemetry.answer_change_before_submit,
  };

  const nextIndex = input.sectionIndex + 1;
  const isLast = nextIndex >= assessment.sections.length;
  if (!isLast) {
    const nextLimit = assessment.sections[nextIndex].time_limit_seconds;
    const now = Date.now();
    const sections = (tel.sections as unknown[]) ?? [];
    tel.sections = [...sections, { index: nextIndex, servedAt: now, deadline: now + nextLimit * 1000 }];
    await prisma.session.update({ where: { id: session.id }, data: { currentSection: nextIndex, telemetry: tel as object } });
    return { done: false };
  }

  await prisma.session.update({
    where: { id: session.id },
    data: { status: "submitted", submittedAt: new Date(), telemetry: tel as object },
  });
  await finalizeReport(session.id);
  return { done: true };
}

/** Score the completed session and write the Report (spec §5, §6). */
async function finalizeReport(sessionId: string): Promise<void> {
  const session = await prisma.session.findUnique({ where: { id: sessionId }, include: { candidate: true, responses: true } });
  if (!session) return;
  const assessment = loadAssessment(session.candidate.roleKey);
  const { config, configVersion } = loadScoringConfig();
  const templates = await prisma.strengthTemplate.findMany();
  const tmap = new Map(templates.map((t) => [`${t.section}|${t.band}`, t.text]));

  const scored = scoreSession({
    assessment,
    responses: session.responses.map((r) => ({ itemId: r.itemId, rawScore: r.rawScore })),
    roleKey: session.candidate.roleKey,
    scoring: config,
    template: (section, band) => tmap.get(`${section}|${band}`) ?? "",
  });

  await prisma.report.upsert({
    where: { sessionId },
    update: {},
    create: {
      candidateId: session.candidateId,
      sessionId,
      sectionScores: scored.sectionScores,
      composite: scored.composite,
      compositeBand: scored.compositeBand,
      strengths: scored.strengths as object,
      developmentAreas: scored.developmentAreas as object,
      scoringVersion: scored.scoringVersion,
      configVersion,
    },
  });
}
