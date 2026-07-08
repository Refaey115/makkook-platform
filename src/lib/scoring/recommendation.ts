// System recommendation (auto-generated from the answers): a verdict, a
// substantive paragraph, reasoning points, and the bullet strengths/weak-points
// lists used by the report + PDF. Written in plain language for HR readers —
// no developer terms. Pure function — unit-testable.

import type { Band } from "./bands";

export interface RecommendationInput {
  firstName: string;
  roleLabel: string;
  composite: number;
  band: Band;
  sections: { title: string; score: number; band: Band }[];
  /** Competency axes (CPS) or group axes: value 0..1 + display raw. */
  radar: { label: string; value: number; raw: string }[];
  flags: { type: string; label: string; detail: string }[];
  bigFive: { domain: string; label: string; pct: number }[];
  avgTimeMs: number;
  timedOutStages: number;
  strengthsEntries: { title: string; score: number; text: string }[];
  devEntries: { title: string; score: number; text: string }[];
}

export interface Recommendation {
  verdict: "proceed" | "hold" | "not_recommended";
  label: string;
  paragraph: string;
  points: string[];
  strengths: string[];
  weakPoints: string[];
}

const VERDICT_LABEL: Record<Recommendation["verdict"], string> = {
  proceed: "Proceed to interview",
  hold: "Hold — verify in interview",
  not_recommended: "Not recommended",
};

export function buildRecommendation(input: RecommendationInput): Recommendation {
  const { band, composite, flags } = input;

  // ── Verdict rules ───────────────────────────────────────────────────────────
  let verdict: Recommendation["verdict"];
  if (band === "Below") verdict = "not_recommended";
  else if (band === "Threshold") verdict = flags.length >= 2 ? "not_recommended" : "hold";
  else if (band === "Strong") verdict = flags.length > 0 ? "hold" : "proceed";
  else verdict = flags.length >= 2 ? "hold" : "proceed"; // Exceptional

  const bySection = [...input.sections].sort((a, b) => b.score - a.score);
  const best = bySection[0];
  const worst = bySection[bySection.length - 1];
  const topComp = [...input.radar].sort((a, b) => b.value - a.value)[0];
  const lowComp = [...input.radar].sort((a, b) => a.value - b.value)[0];

  // ── Paragraph ───────────────────────────────────────────────────────────────
  const s: string[] = [];
  s.push(`${input.firstName} scored ${composite} out of 100 overall (${band}) for the ${input.roleLabel} role.`);
  if (best && worst && best.title !== worst.title) {
    s.push(`Performance was strongest in ${best.title} (${best.score}%) and weakest in ${worst.title} (${worst.score}%).`);
  }
  if (topComp && lowComp && topComp.label !== lowComp.label && input.radar.length > 3) {
    s.push(`Within the role-specific scenarios, ${topComp.label} stood out (${topComp.raw}) while ${lowComp.label} lagged (${lowComp.raw}).`);
  }
  const avgSec = Math.round(input.avgTimeMs / 1000);
  if (input.timedOutStages > 0) {
    s.push(`Pace is a concern: ${input.timedOutStages} question(s) were not finished in time (average ${avgSec}s per question).`);
  } else if (avgSec > 0) {
    s.push(`Working pace was steady at about ${avgSec}s per question, with nothing left unfinished.`);
  }
  if (flags.length === 0) {
    s.push("The session was clean — no warning signs were noticed.");
  } else {
    s.push(`${flags.length} warning sign(s) were noticed (${flags.map((f) => f.label).join("; ")}) — worth asking about directly in the interview.`);
  }
  const notable = [...input.bigFive].sort((a, b) => Math.abs(b.pct - 50) - Math.abs(a.pct - 50))[0];
  if (notable && Math.abs(notable.pct - 50) >= 25) {
    s.push(`The work-style questionnaire suggests notably ${notable.pct >= 50 ? "high" : "low"} ${notable.label} (${notable.pct}/100) — useful context, not part of the score.`);
  }
  const paragraph = s.join(" ");

  // ── Reasoning points (plain language) ───────────────────────────────────────
  const points: string[] = [];
  points.push(`Overall score: ${composite} out of 100 — "${band}" level for this role.`);
  if (verdict === "proceed") points.push("Meets the bar with no serious concerns — recommended to move forward.");
  if (verdict === "hold") points.push("The result is promising but mixed — use the interview to check the weak areas listed below.");
  if (verdict === "not_recommended") points.push("The overall result is below what this role needs right now.");
  for (const f of flags) points.push(f.detail);

  // ── Strengths / weak points bullets ─────────────────────────────────────────
  // A section appears in exactly ONE list, decided by its band — never both, and
  // never a below-bar item under "strengths".
  const strengthText = new Map(input.strengthsEntries.map((e) => [e.title, e.text]));
  const weakText = new Map(input.devEntries.map((e) => [e.title, e.text]));

  const strengths: string[] = [];
  for (const sec of bySection.filter((x) => x.band === "Exceptional" || x.band === "Strong")) {
    const extra = strengthText.get(sec.title);
    strengths.push(`${sec.title} — ${sec.score}%.${extra ? ` ${extra}` : ""}`);
  }
  for (const ax of input.radar.filter((a) => a.value >= 0.75).slice(0, 4)) {
    if (!strengths.some((x) => x.startsWith(ax.label))) strengths.push(`${ax.label} — ${ax.raw}.`);
  }
  if (input.timedOutStages === 0 && flags.length === 0) {
    strengths.push("Finished every section in time with no warning signs.");
  }

  const weakPoints: string[] = [];
  for (const sec of [...bySection].reverse().filter((x) => x.band === "Threshold" || x.band === "Below")) {
    const extra = weakText.get(sec.title);
    weakPoints.push(`${sec.title} — ${sec.score}%.${extra ? ` ${extra}` : ""}`);
  }
  for (const ax of input.radar.filter((a) => a.value < 0.5).slice(0, 4)) {
    if (!weakPoints.some((x) => x.startsWith(ax.label))) weakPoints.push(`${ax.label} — ${ax.raw}.`);
  }
  if (input.timedOutStages > 0) weakPoints.push(`Time management — did not finish ${input.timedOutStages} question(s) in time.`);
  for (const f of flags) {
    if (f.type !== "timeout") weakPoints.push(`${f.label.replace(/ ×\d+$/, "")} — see the warning signs above.`);
  }

  return { verdict, label: VERDICT_LABEL[verdict], paragraph, points, strengths, weakPoints };
}
