// Band mapping + color coding (CPS spec §5). Thresholds come from config.

export type Band = "Exceptional" | "Strong" | "Threshold" | "Below";

export interface BandThresholds {
  exceptional: number; // >= → Exceptional
  strong: number; // >= → Strong
  threshold: number; // >= → Threshold; below → Below
}

export function bandFor(score: number, t: BandThresholds): Band {
  if (score >= t.exceptional) return "Exceptional";
  if (score >= t.strong) return "Strong";
  if (score >= t.threshold) return "Threshold";
  return "Below";
}

/** Dashboard/report chip colors: green/teal/amber/red. */
export const BAND_COLOR: Record<Band, string> = {
  Exceptional: "#1F9D57", // green
  Strong: "#0E9AA0", // teal
  Threshold: "#E0A800", // amber
  Below: "#D0342C", // red
};
