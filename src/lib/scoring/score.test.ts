import { describe, it, expect } from "vitest";
import { scoreSession } from "./score";
import { bandFor } from "./bands";
import type { Assessment } from "@/lib/content";
import type { ScoringConfig } from "@/lib/config";

const BANDS = { excellent: 85, strong: 70, meets_bar: 50 };

function section(id: string) {
  return {
    section_id: id,
    title: id,
    time_limit_seconds: 600,
    items: [
      { item_id: `${id}_1`, type: "mcq", prompt: "q1", options: [{ id: "A", text: "a", score: 1 }, { id: "B", text: "b", score: 0 }] },
      { item_id: `${id}_2`, type: "mcq", prompt: "q2", options: [{ id: "A", text: "a", score: 1 }, { id: "B", text: "b", score: 0 }] },
    ],
  };
}
const ASSESSMENT: Assessment = {
  role_key: "ai_engineer",
  language: "en",
  sections: [section("logic"), section("numerical"), section("role_knowledge"), section("communication")],
};
const CONFIG: ScoringConfig = {
  bands: BANDS,
  roles: { ai_engineer: { weights: { logic: 0.35, numerical: 0.25, role_knowledge: 0.3, communication: 0.1 } } },
};
const tmpl = (s: string, b: string) => `${s}:${b}`;

describe("band thresholds (spec §5.1)", () => {
  it("maps composite to the right band at every boundary", () => {
    expect(bandFor(85, BANDS)).toBe("Excellent");
    expect(bandFor(84, BANDS)).toBe("Strong");
    expect(bandFor(70, BANDS)).toBe("Strong");
    expect(bandFor(69, BANDS)).toBe("Meets bar");
    expect(bandFor(50, BANDS)).toBe("Meets bar");
    expect(bandFor(49, BANDS)).toBe("Below bar");
  });
});

describe("weighted-composite scoring golden vector (spec §5.1, §6)", () => {
  // logic 100, numerical 50, role_knowledge 0, communication 100
  const responses = [
    { itemId: "logic_1", rawScore: 1 }, { itemId: "logic_2", rawScore: 1 },
    { itemId: "numerical_1", rawScore: 1 }, { itemId: "numerical_2", rawScore: 0 },
    { itemId: "role_knowledge_1", rawScore: 0 }, { itemId: "role_knowledge_2", rawScore: 0 },
    { itemId: "communication_1", rawScore: 1 }, { itemId: "communication_2", rawScore: 1 },
  ];
  const r = scoreSession({ assessment: ASSESSMENT, responses, roleKey: "ai_engineer", scoring: CONFIG, template: tmpl });

  it("computes section percentages", () => {
    expect(r.sectionScores).toEqual({ logic: 100, numerical: 50, role_knowledge: 0, communication: 100 });
  });
  it("computes the weighted composite (0.35·100+0.25·50+0.30·0+0.10·100 = 57.5 → 58)", () => {
    expect(r.composite).toBe(58);
    expect(r.compositeBand).toBe("Meets bar");
  });
  it("picks top-2 strengths and bottom-2 development areas with templated text", () => {
    expect(r.strengths.map((e) => e.section)).toEqual(["logic", "communication"]);
    expect(r.developmentAreas.map((e) => e.section)).toEqual(["role_knowledge", "numerical"]);
    expect(r.strengths[0].text).toBe("logic:Excellent");
    expect(r.developmentAreas[0].text).toBe("role_knowledge:Below bar");
  });
  it("unanswered items score 0 (missing responses)", () => {
    const partial = scoreSession({ assessment: ASSESSMENT, responses: [{ itemId: "logic_1", rawScore: 1 }], roleKey: "ai_engineer", scoring: CONFIG, template: tmpl });
    expect(partial.sectionScores.logic).toBe(50); // 1 of 2 correct
    expect(partial.sectionScores.numerical).toBe(0);
  });
});
