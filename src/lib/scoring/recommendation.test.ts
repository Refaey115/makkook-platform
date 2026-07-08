import { describe, it, expect } from "vitest";
import { buildRecommendation, type RecommendationInput } from "./recommendation";

// Reproduces the reported bug scenario: only 3 scored sections, so the old
// "top-2" picker put a below-bar section under strengths AND weak points.
function input(over: Partial<RecommendationInput> = {}): RecommendationInput {
  return {
    firstName: "Mohamed",
    roleLabel: "Admin",
    composite: 51,
    band: "Threshold",
    sections: [
      { title: "Role-Specific Judgment", score: 65, band: "Strong" },
      { title: "Logical Reasoning", score: 40, band: "Below" },
      { title: "Communication", score: 25, band: "Below" },
    ],
    radar: [
      { label: "Confidentiality Incident Response", value: 1, raw: "6/6" },
      { label: "Financial Accuracy", value: 0.33, raw: "3/9" },
      { label: "Vendor Management", value: 0.66, raw: "6/9" },
      { label: "Process Thinking", value: 0.77, raw: "7/9" },
    ],
    flags: [
      { type: "timeout", label: "Ran out of time ×1", detail: "Did not finish in time on: Scenario 1, Stage 1 (Prioritization & Delegation)." },
      { type: "fast_top_pick", label: "Very fast answers ×13", detail: "Chose the best answer in under 8 seconds on 13 of the 24 scenario questions — unusually fast for questions of this depth. Examples: Scenario 1 · Stage 4, Scenario 2 · Stage 3, Scenario 3 · Stage 1 (and 10 more)." },
    ],
    bigFive: [{ domain: "C", label: "Conscientiousness", pct: 90 }],
    avgTimeMs: 8000,
    timedOutStages: 1,
    strengthsEntries: [
      { title: "Role-Specific Judgment", score: 65, text: "Strong role-specific judgment — reliably above the bar for this role." },
      { title: "Logical Reasoning", score: 40, text: "Below the bar on logical reasoning — probe this area directly in the interview." },
    ],
    devEntries: [
      { title: "Communication", score: 25, text: "Below the bar on communication — probe this area directly in the interview." },
      { title: "Logical Reasoning", score: 40, text: "Below the bar on logical reasoning — probe this area directly in the interview." },
    ],
    ...over,
  };
}

describe("verdict rules", () => {
  it("Below → not recommended", () => {
    expect(buildRecommendation(input({ band: "Below", flags: [] })).verdict).toBe("not_recommended");
  });
  it("Threshold with ≥2 flags → not recommended; with fewer → hold", () => {
    expect(buildRecommendation(input()).verdict).toBe("not_recommended");
    expect(buildRecommendation(input({ flags: input().flags.slice(0, 1) })).verdict).toBe("hold");
  });
  it("Strong: clean → proceed; flagged → hold", () => {
    expect(buildRecommendation(input({ band: "Strong", flags: [] })).verdict).toBe("proceed");
    expect(buildRecommendation(input({ band: "Strong" })).verdict).toBe("hold");
  });
  it("Exceptional with ≥2 flags → hold", () => {
    expect(buildRecommendation(input({ band: "Exceptional" })).verdict).toBe("hold");
  });
});

describe("strengths / weak points lists (the reported bug)", () => {
  const r = buildRecommendation(input());

  it("a below-bar section NEVER appears under strengths", () => {
    expect(r.strengths.join("\n")).not.toContain("Logical Reasoning");
    expect(r.strengths.join("\n")).not.toContain("Below the bar");
  });
  it("no section title appears in both lists", () => {
    const titles = (list: string[]) => list.map((x) => x.split(" — ")[0]);
    const both = titles(r.strengths).filter((t) => titles(r.weakPoints).includes(t));
    expect(both).toEqual([]);
  });
  it("weak sections appear on the weak side, worst first", () => {
    expect(r.weakPoints[0]).toContain("Communication — 25%");
    expect(r.weakPoints[1]).toContain("Logical Reasoning — 40%");
  });
  it("strong competencies land in strengths, weak ones in weak points", () => {
    expect(r.strengths.join("\n")).toContain("Confidentiality Incident Response — 6/6");
    expect(r.weakPoints.join("\n")).toContain("Financial Accuracy — 3/9");
  });
});

describe("plain-language output (no developer terms)", () => {
  const r = buildRecommendation(input());
  const all = [r.paragraph, ...r.points, ...r.strengths, ...r.weakPoints].join("\n");

  it("uses friendly flag labels in the paragraph", () => {
    expect(r.paragraph).toContain("warning sign");
    expect(r.paragraph).toContain("Ran out of time ×1");
    expect(r.paragraph).toContain("Very fast answers ×13");
  });
  it("passes friendly flag details through to the reasoning points", () => {
    expect(r.points.join("\n")).toContain("Scenario 1, Stage 1 (Prioritization & Delegation)");
  });
  it("contains no raw section ids anywhere", () => {
    expect(all).not.toMatch(/admin_s\d/i);
    expect(all).not.toMatch(/_st\d/i);
  });
  it("states the score plainly", () => {
    expect(r.points[0]).toBe('Overall score: 51 out of 100 — "Threshold" level for this role.');
  });
});
