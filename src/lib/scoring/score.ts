// Weighted-composite scoring + strengths/weaknesses. Pure & golden-vector
// tested. The server is the ONLY place scoring happens (§9).
//
// Sections are aggregated by weight_group (default = section_id) so e.g. all 24
// CPS stage-sections score together as "role_specific". Sections with
// scored:false (Big Five work-style) are excluded from the composite entirely.

import type { Assessment } from "@/lib/content";
import { itemMaxScore } from "@/lib/content";
import type { ScoringConfig } from "@/lib/config";
import { bandFor, type Band } from "./bands";

export const SCORING_VERSION = "weighted-composite-v2";

export interface ScoredEntry {
  section: string; // weight-group key
  title: string;
  score: number; // 0–100
  text: string;
}
export interface ScoredReport {
  sectionScores: Record<string, number>; // per weight-group, 0–100
  composite: number;
  compositeBand: Band;
  strengths: ScoredEntry[];
  developmentAreas: ScoredEntry[];
  scoringVersion: string;
}

export interface ScoreInput {
  assessment: Assessment;
  /** pending = open-ended answer not graded yet → left out of points and max. */
  responses: { itemId: string; rawScore: number; pending?: boolean }[];
  roleKey: string;
  /** Role weights from the DB; falls back to scoring.roles[roleKey]. */
  weights?: Record<string, number>;
  scoring: ScoringConfig;
  /** Interpretive sentence for (group, band) — from StrengthTemplate (§6). */
  template: (group: string, band: Band) => string;
}

const GROUP_LABEL: Record<string, string> = {
  logic: "Logical Reasoning",
  communication: "Communication",
  role_specific: "Role-Specific Judgment",
  role_judgment: "Professional Judgment",
};

export function groupLabel(group: string, assessment?: Assessment): string {
  if (GROUP_LABEL[group]) return GROUP_LABEL[group];
  const section = assessment?.sections.find((s) => (s.weight_group ?? s.section_id) === group);
  return section?.title.en ?? group;
}

export function scoreSession(input: ScoreInput): ScoredReport {
  const { assessment, responses, roleKey, scoring, template } = input;
  const earned = new Map(responses.map((r) => [r.itemId, r.rawScore]));
  const pending = new Set(responses.filter((r) => r.pending).map((r) => r.itemId));
  const thresholds = scoring.bands;
  const weights = input.weights ?? scoring.roles[roleKey]?.weights ?? {};

  // Aggregate earned/max per weight group over scored sections only.
  const groups = new Map<string, { got: number; max: number }>();
  for (const section of assessment.sections) {
    if (section.scored === false) continue;
    const key = section.weight_group ?? section.section_id;
    const g = groups.get(key) ?? { got: 0, max: 0 };
    for (const item of section.items) {
      if (pending.has(item.item_id)) continue;
      g.got += earned.get(item.item_id) ?? 0;
      g.max += itemMaxScore(item);
    }
    groups.set(key, g);
  }

  const sectionScores: Record<string, number> = {};
  for (const [key, g] of groups) {
    sectionScores[key] = g.max > 0 ? Math.round((g.got / g.max) * 100) : 0;
  }

  // Weighted composite (weights defined per role), normalised over the groups
  // this test actually has — so a role missing a weighted group (e.g. a new role
  // with no role-specific questions yet) still scores on a 0–100 scale. With all
  // groups present and weights summing to 1 this is the plain weighted sum.
  let composite = 0;
  let weightSum = 0;
  for (const [key, score] of Object.entries(sectionScores)) {
    composite += (weights[key] ?? 0) * score;
    weightSum += weights[key] ?? 0;
  }
  composite = weightSum > 0 ? Math.round(composite / weightSum) : 0;
  const compositeBand = bandFor(composite, thresholds);

  // Strengths = top 2 groups; development areas = bottom 2 (§6).
  const entry = (group: string): ScoredEntry => {
    const score = sectionScores[group];
    const band = bandFor(score, thresholds);
    return { section: group, title: groupLabel(group, assessment), score, text: template(group, band) };
  };
  const ranked = Object.keys(sectionScores).sort((a, b) => sectionScores[b] - sectionScores[a]);
  const strengths = ranked.slice(0, 2).map(entry);
  const developmentAreas = ranked.slice(-2).reverse().map(entry);

  return { sectionScores, composite, compositeBand, strengths, developmentAreas, scoringVersion: SCORING_VERSION };
}
