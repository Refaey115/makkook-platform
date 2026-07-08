// Drives a full candidate session through the REAL engine path (submitSection →
// scoring → report), section by section, including one timed-out CPS stage and
// one suspiciously-fast top pick — so the report shows integrity flags.
//   npx tsx scripts/e2e-drive.ts [roleKey] [name]
// Requires the dev DB. RETAKES are bypassed by using a unique email per run.

process.env.RETAKES_ALLOWED = "true";

import { prisma } from "../src/lib/db";
import { loadAssessment, resolveGenerated, contentVersion, itemMaxScore } from "../src/lib/content";
import { submitSection } from "../src/app/candidate/actions";

async function main() {
  const roleKey = process.argv[2] ?? "admin";
  const name = process.argv[3] ?? "Sara Khan";
  const assessment = loadAssessment(roleKey);
  const generated = resolveGenerated(assessment);
  const now = Date.now();

  const candidate = await prisma.candidate.create({
    data: {
      fullName: name,
      email: `e2e-${now}@example.com`,
      phone: "+20 100 000 0000",
      roleKey,
      consent: { acceptedAt: new Date().toISOString(), retentionMonths: 24 },
    },
  });
  const session = await prisma.session.create({
    data: {
      candidateId: candidate.id,
      contentVersion: contentVersion(assessment),
      currentSection: 0,
      startedAt: new Date(now - 45 * 60_000),
      telemetry: {
        generated,
        language: "en",
        events: { tab_switch_count: 0, focus_loss_events: 0, paste_events: 0, answer_change_before_submit: 0 },
        sections: [{ index: 0, servedAt: now, deadline: now + assessment.sections[0].time_limit_seconds * 1000 }],
      },
    },
  });

  // Answer plan: strong on logic/communication, mixed numerical, good CPS with
  // one skipped stage (timeout) and one fast top pick (integrity flags).
  let cpsIndex = 0;
  for (let idx = 0; idx < assessment.sections.length; idx++) {
    const fresh = await prisma.session.findUnique({ where: { id: session.id }, include: { candidate: true } });
    const tel = fresh!.telemetry as { generated?: Record<string, { options: { id: string; score: number }[] }> };
    const section = assessment.sections[idx];
    const isCps = section.weight_group === "role_specific";
    if (isCps) cpsIndex++;

    const skipStage = isCps && cpsIndex === 5; // one timed-out CPS stage
    const answers = skipStage
      ? []
      : section.items.map((item, i) => {
          const opts = item.type === "parameterized_numeric" ? (tel.generated?.[item.item_id]?.options ?? []) : item.options;
          const max = Math.max(...opts.map((o) => o.score));
          let target: number;
          if (section.section_id === "big_five") target = opts[i % 2 === 0 ? 3 : 2].score; // mixed likert
          else if (section.section_id === "numerical") target = i < 7 ? max : 0; // 7/10 or /12
          else if (section.section_id === "communication") target = i < 6 ? max : 0;
          else if (section.section_id === "logic") target = i < 8 ? max : 0;
          else target = cpsIndex % 4 === 0 ? Math.min(2, max) : max; // CPS mostly best, some 2s
          const opt = opts.find((o) => o.score === target) ?? opts[0];
          const fast = isCps && cpsIndex === 3; // one fast top pick
          return { itemId: item.item_id, optionId: opt.id, responseTimeMs: fast ? 5000 : 20000 + i * 1500 };
        });

    const res = await submitSection({
      sessionId: session.id,
      sectionIndex: idx,
      answers,
      telemetry: {
        tab_switch_count: isCps && cpsIndex === 2 ? 3 : 0, // one tab-switch flag
        focus_loss_events: 0,
        paste_events: isCps && cpsIndex === 7 ? 1 : 0, // one paste flag
        answer_change_before_submit: 1,
        language: "en",
      },
    });
    if (res.done) break;
  }

  const report = await prisma.report.findFirst({ where: { candidateId: candidate.id } });
  console.log(`\n${name} (${roleKey}) — ${assessment.sections.reduce((a, s) => a + s.items.length, 0)} questions`);
  console.log(`sections: ${JSON.stringify(report?.sectionScores)}`);
  console.log(`composite ${report?.composite} (${report?.compositeBand})  config ${report?.configVersion}`);
  console.log(`report:  /recruiter/candidates/${candidate.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
