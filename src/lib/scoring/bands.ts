// Band mapping + color coding (spec §5.1, §7.1). Thresholds come from config.

export type Band = "Excellent" | "Strong" | "Meets bar" | "Below bar";

export interface BandThresholds {
  excellent: number;
  strong: number;
  meets_bar: number;
}

export function bandFor(score: number, t: BandThresholds): Band {
  if (score >= t.excellent) return "Excellent";
  if (score >= t.strong) return "Strong";
  if (score >= t.meets_bar) return "Meets bar";
  return "Below bar";
}

/** Dashboard/report chip colors (spec §7.1): green/teal/amber/red. */
export const BAND_COLOR: Record<Band, string> = {
  Excellent: "#1F9D57", // green
  Strong: "#0E9AA0", // teal
  "Meets bar": "#E0A800", // amber
  "Below bar": "#D0342C", // red
};
