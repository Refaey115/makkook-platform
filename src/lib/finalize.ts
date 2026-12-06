import { prisma } from "@/lib/db";
import { getSessionAssessment } from "@/app/candidate/actions";
import { loadScoringConfig, weightsVersion } from "@/lib/config";
import { scoreSession } from "@/lib/scoring/score";

/**
 * Score a completed session and write (or re-write, e.g. after an open answer is
 * graded) its Report (§5, §6); keeps the candidate summary in sync. Lives outside
 * the "use server" actions file so it can't be called from the browser.
 */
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

  const openItems = new Set(
    assessment.sections.flatMap((s) => s.items.filter((i) => i.type === "open").map((i) => i.item_id)),
  );

  const scored = scoreSession({
    assessment,
    responses: session.responses.map((r) =>
      openItems.has(r.itemId)
        ? { itemId: r.itemId, rawScore: r.manualScore ?? 0, pending: r.manualScore == null && !!r.answerText }
        : { itemId: r.itemId, rawScore: r.rawScore },
    ),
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
