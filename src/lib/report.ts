import { prisma } from "@/lib/db";
import { loadAssessment } from "@/lib/content";
import { loadScoringConfig } from "@/lib/config";
import { bandFor } from "@/lib/scoring/bands";

// Assemble a candidate's full report for the inline view / PDF (spec §7.3).

export interface ReportItemReview {
  itemId: string;
  sectionTitle: string;
  prompt: string;
  options: { id: string; text: string }[];
  chosen: string;
  correctId?: string;
  correctText?: string;
  rawScore: number;
  timeMs: number;
}

export async function loadReport(candidateId: string) {
  const candidate = await prisma.candidate.findUnique({ where: { id: candidateId } });
  if (!candidate) return null;
  const report = await prisma.report.findFirst({ where: { candidateId }, orderBy: { generatedAt: "desc" } });
  if (!report) return null;

  const session = await prisma.session.findUnique({ where: { id: report.sessionId }, include: { responses: true } });
  const notes = await prisma.interviewerNote.findMany({ where: { candidateId }, orderBy: { createdAt: "desc" } });
  const roleRow = await prisma.role.findUnique({ where: { key: candidate.roleKey } });
  const assessment = loadAssessment(candidate.roleKey);

  const itemIndex = new Map<string, { prompt: string; options: { id: string; text: string; score: number }[]; sectionTitle: string }>();
  for (const s of assessment.sections) {
    for (const it of s.items) itemIndex.set(it.item_id, { prompt: it.prompt, options: it.options, sectionTitle: s.title });
  }

  const items: ReportItemReview[] = (session?.responses ?? []).map((r) => {
    const ref = itemIndex.get(r.itemId);
    const correct = ref?.options.reduce((a, b) => (b.score > a.score ? b : a));
    return {
      itemId: r.itemId,
      sectionTitle: ref?.sectionTitle ?? "",
      prompt: ref?.prompt ?? r.itemId,
      options: ref?.options.map((o) => ({ id: o.id, text: o.text })) ?? [],
      chosen: r.chosenOption,
      correctId: correct?.id,
      correctText: correct?.text,
      rawScore: r.rawScore,
      timeMs: r.responseTimeMs,
    };
  });

  const sectionScores = report.sectionScores as Record<string, number>;
  const { config } = loadScoringConfig();
  const sections = assessment.sections.map((s) => {
    const score = sectionScores[s.section_id] ?? 0;
    return { sectionId: s.section_id, title: s.title, score, band: bandFor(score, config.bands) };
  });

  const totalTimeMs =
    session?.submittedAt && session?.startedAt
      ? session.submittedAt.getTime() - session.startedAt.getTime()
      : (session?.responses.reduce((a, r) => a + r.responseTimeMs, 0) ?? 0);

  return {
    candidate,
    roleLabel: roleRow?.label ?? candidate.roleKey,
    report,
    notes,
    items,
    sections,
    totalTimeMs,
    telemetry: (session?.telemetry as { events?: Record<string, number> } | null) ?? null,
    submittedAt: session?.submittedAt ?? null,
  };
}

export type LoadedReport = NonNullable<Awaited<ReturnType<typeof loadReport>>>;
