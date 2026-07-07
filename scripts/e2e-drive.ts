// Creates a scored candidate report via the real scoring pipeline (no HTTP), so
// the recruiter dashboard/report/PDF have data to render. Requires the dev DB.
//   npx tsx scripts/e2e-drive.ts [roleKey]

import { prisma } from "../src/lib/db";
import { loadAssessment, contentVersion, scoreForChoice } from "../src/lib/content";
import { loadScoringConfig } from "../src/lib/config";
import { scoreSession } from "../src/lib/scoring/score";

const PLAN: Record<string, "correct" | "wrong" | "half"> = {
  logic: "correct",
  numerical: "half",
  role_knowledge: "wrong",
  communication: "correct",
};

async function main() {
  const roleKey = process.argv[2] ?? "ai_engineer";
  const assessment = loadAssessment(roleKey);
  const started = new Date(Date.now() - 12 * 60_000);

  const candidate = await prisma.candidate.create({
    data: { fullName: "Sara Khan", email: "sara@example.com", phone: "+20 100 000 0000", roleKey, consent: { acceptedAt: started.toISOString(), retentionMonths: 24 } },
  });
  const session = await prisma.session.create({
    data: {
      candidateId: candidate.id,
      contentVersion: contentVersion(assessment),
      status: "submitted",
      startedAt: started,
      submittedAt: new Date(),
      currentSection: assessment.sections.length,
      telemetry: { events: { tab_switch_count: 1, focus_loss_events: 0, paste_events: 0, answer_change_before_submit: 2 } },
    },
  });

  let t = started.getTime();
  const rows = [];
  for (const sec of assessment.sections) {
    const plan = PLAN[sec.section_id] ?? "correct";
    sec.items.forEach((item, i) => {
      t += 7000;
      const correct = item.options.reduce((a, b) => (b.score > a.score ? b : a));
      const wrong = item.options.find((o) => o.score === 0) ?? item.options[0];
      const opt = plan === "wrong" ? wrong : plan === "half" ? (i % 2 === 0 ? correct : wrong) : correct;
      rows.push({
        sessionId: session.id,
        itemId: item.item_id,
        sectionId: sec.section_id,
        chosenOption: opt.id,
        rawScore: scoreForChoice(item, opt.id),
        presentedAt: new Date(t - 7000),
        answeredAt: new Date(t),
        responseTimeMs: 7000,
      });
    });
  }
  await prisma.response.createMany({ data: rows });

  const { config, configVersion } = loadScoringConfig();
  const templates = await prisma.strengthTemplate.findMany();
  const tmap = new Map(templates.map((x) => [`${x.section}|${x.band}`, x.text]));
  const scored = scoreSession({
    assessment,
    responses: rows.map((r) => ({ itemId: r.itemId, rawScore: r.rawScore })),
    roleKey,
    scoring: config,
    template: (s, b) => tmap.get(`${s}|${b}`) ?? "",
  });
  await prisma.report.create({
    data: {
      candidateId: candidate.id,
      sessionId: session.id,
      sectionScores: scored.sectionScores,
      composite: scored.composite,
      compositeBand: scored.compositeBand,
      strengths: scored.strengths as object,
      developmentAreas: scored.developmentAreas as object,
      scoringVersion: scored.scoringVersion,
      configVersion,
    },
  });

  console.log(`\ncandidate ${candidate.id} (${candidate.fullName}, ${roleKey})`);
  console.log(`sections: ${JSON.stringify(scored.sectionScores)}`);
  console.log(`composite ${scored.composite} (${scored.compositeBand})  config ${configVersion}`);
  console.log(`report:  /recruiter/candidates/${candidate.id}`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
