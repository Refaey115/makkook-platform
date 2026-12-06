"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import {
  applyGenerated,
  resolveGenerated,
  scoreForChoice,
  type Assessment,
  type GeneratedMap,
} from "@/lib/content";
import { loadScoringConfig, weightsVersion } from "@/lib/config";
import { loadRoleAssessment, loadSnapshot, saveSnapshot } from "@/lib/assessments";
import { scoreSession } from "@/lib/scoring/score";

// The candidate flow is server-authoritative (§4.4, §9): scoring, section
// deadlines, generated values, and ordering all live here; the client is never
// trusted.

const DEADLINE_GRACE_MS = 5_000;

const clamp = (ms: number, maxMs: number) => Math.max(0, Math.min(ms, maxMs));

/** The concrete assessment for a session (static bank + per-session generated items). */
export async function getSessionAssessment(session: {
  telemetry: unknown;
  contentVersion: string;
  candidate: { roleKey: string };
}): Promise<Assessment> {
  // The frozen version this session started on — later question edits never
  // change what it is scored and reported against.
  const base = await loadSnapshot(session.contentVersion, session.candidate.roleKey);
  const tel = (session.telemetry as { generated?: GeneratedMap }) ?? {};
  return applyGenerated(base, tel.generated);
}

const InfoZ = z.object({
  roleKey: z.string(),
  fullName: z.string().min(1).max(120),
  email: z.string().trim().toLowerCase().email(),
  phone: z.string().max(40).optional().or(z.literal("")),
  // About-you background (shown to recruiters on the report).
  age: z.coerce.number().int().min(16).max(80),
  educationLevel: z.enum(["High school", "Diploma", "Bachelor's", "Master's", "PhD", "Other"]),
  fieldOfStudy: z.string().max(120).optional().or(z.literal("")),
  yearsExperience: z.enum(["No experience", "Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "10+ years"]),
  employmentStatus: z.enum(["Employed full-time", "Employed part-time", "Freelancer", "Student", "Unemployed", "Other"]),
  jobTitle: z.string().max(120).optional().or(z.literal("")),
  area: z.string().min(1).max(120),
});
export type CandidateInfo = z.infer<typeof InfoZ>;

/** Consent + basic info → create Candidate + Session, then enter the runner. */
// Errors are RETURNED, not thrown: in production Next.js replaces the message of
// any error thrown from a server action with a generic one, so candidates would
// never see why they were blocked.
const FIELD_LABELS: Record<string, string> = {
  fullName: "Full name",
  email: "Email",
  phone: "Phone",
  age: "Age",
  educationLevel: "Education level",
  fieldOfStudy: "Field of study",
  yearsExperience: "Years of experience",
  employmentStatus: "Employment status",
  jobTitle: "Job title",
  area: "City / area",
};

export async function startAssessment(raw: z.infer<typeof InfoZ>): Promise<{ error: string } | void> {
  const parsed = InfoZ.safeParse(raw);
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    return { error: `Please check this field: ${FIELD_LABELS[field] ?? field}.` };
  }
  const input = parsed.data;
  const role = await prisma.role.findUnique({ where: { key: input.roleKey } });
  if (!role || !role.active) return { error: "This role is not currently available." };

  // Retakes blocked by default (CPS spec §2) — override with RETAKES_ALLOWED=true.
  if (process.env.RETAKES_ALLOWED !== "true") {
    const prior = await prisma.session.findFirst({
      where: { status: "submitted", candidate: { email: input.email.toLowerCase(), roleKey: input.roleKey } },
    });
    if (prior) {
      return { error: "You have already completed this assessment. The Makkook team will contact you." };
    }
  }

  const assessment = await loadRoleAssessment(input.roleKey);
  if (assessment.sections.length === 0) return { error: "This role is not currently available." };
  const version = await saveSnapshot(assessment);
  // Per-candidate values for parameterized stages — persisted so the interviewer
  // sees the exact numbers the candidate saw (CPS spec §3.1).
  const generated = resolveGenerated(assessment);
  const firstLimit = assessment.sections[0]?.time_limit_seconds ?? 600;
  const now = Date.now();

  const candidate = await prisma.candidate.create({
    data: {
      fullName: input.fullName,
      email: input.email.toLowerCase(),
      phone: input.phone || null,
      roleKey: input.roleKey,
      consent: { acceptedAt: new Date().toISOString(), retentionMonths: 24 },
      profile: {
        age: input.age,
        educationLevel: input.educationLevel,
        fieldOfStudy: input.fieldOfStudy || undefined,
        yearsExperience: input.yearsExperience,
        employmentStatus: input.employmentStatus,
        jobTitle: input.jobTitle || undefined,
        area: input.area,
      },
    },
  });

  const session = await prisma.session.create({
    data: {
      candidateId: candidate.id,
      contentVersion: version,
      currentSection: 0,
      telemetry: {
        generated,
        language: "en",
        events: { tab_switch_count: 0, focus_loss_events: 0, paste_events: 0, answer_change_before_submit: 0 },
        sections: [{ index: 0, servedAt: now, deadline: now + firstLimit * 1000 }],
      } as unknown as object,
    },
  });

  redirect(`/candidate/session/${session.id}`);
}

const SubmitZ = z.object({
  sessionId: z.string(),
  sectionIndex: z.number().int().nonnegative(),
  answers: z.array(
    z.object({ itemId: z.string(), optionId: z.string(), responseTimeMs: z.number().int().nonnegative() }),
  ),
  telemetry: z.object({
    tab_switch_count: z.number().int().nonnegative(),
    focus_loss_events: z.number().int().nonnegative(),
    paste_events: z.number().int().nonnegative(),
    answer_change_before_submit: z.number().int().nonnegative(),
    language: z.string().optional(),
  }),
});

/** Persist a section's answers (server-scored), advance, and finalize on last. */
export async function submitSection(raw: z.infer<typeof SubmitZ>): Promise<{ done: boolean }> {
  const input = SubmitZ.parse(raw);
  const session = await prisma.session.findUnique({ where: { id: input.sessionId }, include: { candidate: true } });
  if (!session || session.status !== "started") throw new Error("Session is not active.");
  // No back-navigation / no replay: you can only submit the current section (§4.4).
  if (input.sectionIndex !== session.currentSection) throw new Error("Section out of order.");

  const assessment = await getSessionAssessment(session);
  const section = assessment.sections[input.sectionIndex];
  if (!section) throw new Error("Unknown section.");
  const maxMs = section.time_limit_seconds * 1000;

  // Server-enforced deadline (CPS spec §2): past deadline+grace ⇒ answers score 0
  // and the stage is flagged 'timeout'. The client timer is display-only.
  const tel = (session.telemetry as Record<string, unknown>) ?? {};
  const sections = ((tel.sections as Record<string, unknown>[]) ?? []) as {
    index: number;
    servedAt: number;
    deadline: number;
    [k: string]: unknown;
  }[];
  const now = Date.now();
  const secMeta = sections.find((s) => s.index === input.sectionIndex);
  const late = !!secMeta && now > secMeta.deadline + DEADLINE_GRACE_MS;
  const answeredIds = new Set(input.answers.map((a) => a.itemId));
  const unanswered = section.items.some((it) => !answeredIds.has(it.item_id));
  const timedOut = late || unanswered;

  // Server computes each score from the answer key (never trust the client, §4.4).
  for (const a of input.answers) {
    const item = section.items.find((i) => i.item_id === a.itemId);
    if (!item) continue;
    const rawScore = late ? 0 : scoreForChoice(item, a.optionId);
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

  // Accumulate totals + per-stage snapshot (drives the integrity flags strip).
  const ev = (tel.events as Record<string, number>) ?? {};
  tel.events = {
    tab_switch_count: (ev.tab_switch_count ?? 0) + input.telemetry.tab_switch_count,
    focus_loss_events: (ev.focus_loss_events ?? 0) + input.telemetry.focus_loss_events,
    paste_events: (ev.paste_events ?? 0) + input.telemetry.paste_events,
    answer_change_before_submit: (ev.answer_change_before_submit ?? 0) + input.telemetry.answer_change_before_submit,
  };
  if (input.telemetry.language) tel.language = input.telemetry.language;
  if (secMeta) {
    secMeta.submittedAt = now;
    secMeta.timeMs = now - secMeta.servedAt;
    secMeta.timeout = timedOut;
    secMeta.tab_switch_count = input.telemetry.tab_switch_count;
    secMeta.focus_loss_events = input.telemetry.focus_loss_events;
    secMeta.paste_events = input.telemetry.paste_events;
    secMeta.answer_change_before_submit = input.telemetry.answer_change_before_submit;
    secMeta.section_id = section.section_id;
  }

  const nextIndex = input.sectionIndex + 1;
  const isLast = nextIndex >= assessment.sections.length;
  if (!isLast) {
    const nextLimit = assessment.sections[nextIndex].time_limit_seconds;
    sections.push({ index: nextIndex, servedAt: now, deadline: now + nextLimit * 1000 });
    tel.sections = sections;
    await prisma.session.update({
      where: { id: session.id },
      data: { currentSection: nextIndex, telemetry: tel as object },
    });
    return { done: false };
  }

  tel.sections = sections;
  await prisma.session.update({
    where: { id: session.id },
    data: { status: "submitted", submittedAt: new Date(), telemetry: tel as object },
  });
  await finalizeReport(session.id);
  return { done: true };
}

/** Score the completed session and write (or re-write, e.g. after grading an
 *  open answer) the Report (§5, §6); keeps the candidate summary in sync. */
export async function finalizeReport(sessionId: string): Promise<void> {
  const session = await prisma.session.findUnique({
    where: { id: sessionId },
    include: { candidate: true, responses: true },
  });
  if (!session) return;
  const assessment = await getSessionAssessment(session);
  const { config, configVersion } = loadScoringConfig();
  const role = await prisma.role.findUnique({ where: { key: session.candidate.roleKey } });
  const weights = (role?.weights as Record<string, number> | null) ?? undefined;
  const templates = await prisma.strengthTemplate.findMany();
  const tmap = new Map(templates.map((t) => [`${t.section}|${t.band}`, t.text]));

  const scored = scoreSession({
    assessment,
    responses: session.responses.map((r) => ({ itemId: r.itemId, rawScore: r.rawScore })),
    roleKey: session.candidate.roleKey,
    weights,
    scoring: config,
    template: (group, band) => tmap.get(`${group}|${band}`) ?? "",
  });

  const data = {
    sectionScores: scored.sectionScores,
    composite: scored.composite,
    compositeBand: scored.compositeBand,
    strengths: scored.strengths as object,
    developmentAreas: scored.developmentAreas as object,
    scoringVersion: scored.scoringVersion,
    configVersion: weights ? weightsVersion(config.bands, weights) : configVersion,
  };
  await prisma.report.upsert({
    where: { sessionId },
    update: data,
    create: { candidateId: session.candidateId, sessionId, ...data },
  });
  await prisma.candidate.update({
    where: { id: session.candidateId },
    data: {
      status: "submitted",
      submittedAt: session.submittedAt,
      latestComposite: scored.composite,
      latestBand: scored.compositeBand,
    },
  });
}
