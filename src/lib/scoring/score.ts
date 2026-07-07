// Weighted-composite scoring + strengths/weaknesses (spec §5.1, §6). Pure &
// golden-vector tested. The server is the ONLY place scoring happens (§9).

import type { Assessment } from "@/lib/content";
import { itemMaxScore } from "@/lib/content";
import type { ScoringConfig } from "@/lib/config";
import { bandFor, type Band } from "./bands";

export const SCORING_VERSION = "weighted-composite-v1";

export interface ScoredEntry {
  section: string;
  title: string;
  score: number;
  text: string;
}
export interface ScoredReport {
  sectionScores: Record<string, number>;
  composite: number;
  compositeBand: Band;
  strengths: ScoredEntry[];
  developmentAreas: ScoredEntry[];
  scoringVersion: string;
}

export interface ScoreInput {
  assessment: Assessment;
  responses: { itemId: string; rawScore: number }[];
  roleKey: string;
  scoring: ScoringConfig;
  /** Interpretive sentence for (section, band) — from StrengthTemplate (§6). */
  template: (section: string, band: Band) => string;
}

/** section % = Σ earned item scores / Σ max item scores × 100 (spec §5.1). */
function sectionPercent(assessment: Assessment, sectionId: string, earned: Map<string, number>): number {
  const section = assessment.sections.find((s) => s.section_id === sectionId);
  if (!section) return 0;
  let got = 0;
  let max = 0;
  for (const item of section.items) {
    got += earned.get(item.item_id) ?? 0;
    max += itemMaxScore(item);
  }
  return max > 0 ? Math.round((got / max) * 100) : 0;
}

export function scoreSession(input: ScoreInput): ScoredReport {
  const { assessment, responses, roleKey, scoring, template } = input;
  const earned = new Map(responses.map((r) => [r.itemId, r.rawScore]));
  const thresholds = scoring.bands;
  const weights = scoring.roles[roleKey]?.weights ?? {};

  const sectionScores: Record<string, number> = {};
  for (const s of assessment.sections) {
    sectionScores[s.section_id] = sectionPercent(assessment, s.section_id, earned);
  }

  // Weighted composite (weights defined per role, spec §5.1).
  let composite = 0;
  for (const [sectionId, score] of Object.entries(sectionScores)) {
    composite += (weights[sectionId] ?? 0) * score;
  }
  composite = Math.round(composite);
  const compositeBand = bandFor(composite, thresholds);

  // Strengths = top 2 sections; development areas = bottom 2 (spec §6).
  const titleOf = (id: string) => assessment.sections.find((s) => s.section_id === id)?.title ?? id;
  const entry = (section: string): ScoredEntry => {
    const score = sectionScores[section];
    const band = bandFor(score, thresholds);
    return { section, title: titleOf(section), score, text: template(section, band) };
  };
  const ranked = Object.keys(sectionScores).sort((a, b) => sectionScores[b] - sectionScores[a]);
  const strengths = ranked.slice(0, 2).map(entry);
  const developmentAreas = ranked.slice(-2).reverse().map(entry);

  return { sectionScores, composite, compositeBand, strengths, developmentAreas, scoringVersion: SCORING_VERSION };
}
