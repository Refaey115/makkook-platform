import { describe, it, expect } from "vitest";
import { scoreSession } from "./score";
import { bandFor } from "./bands";
import type { Assessment } from "@/lib/content";
import type { ScoringConfig } from "@/lib/config";

const BANDS = { exceptional: 80, strong: 60, threshold: 45 };
const L = (s: string) => ({ en: s, ar: s });

function mcqSection(id: string, group?: string) {
  return {
    section_id: id,
    title: L(id),
    time_limit_seconds: 600,
    weight_group: group,
    items: [
      { item_id: `${id}_1`, type: "mcq" as const, prompt: L("q1"), options: [{ id: "A", text: L("a"), score: 1 }, { id: "B", text: L("b"), score: 0 }] },
      { item_id: `${id}_2`, type: "mcq" as const, prompt: L("q2"), options: [{ id: "A", text: L("a"), score: 1 }, { id: "B", text: L("b"), score: 0 }] },
    ],
  };
}

const ASSESSMENT: Assessment = {
  role_key: "ai_engineer",
  languages: ["en", "ar"],
  default_language: "en",
  sections: [
    // Unscored Big Five — must be excluded from the composite entirely.
    {
      section_id: "big_five",
      title: L("Work Style"),
      time_limit_seconds: 600,
      scored: false,
      items: [{ item_id: "b5_1", type: "likert", domain: "O", prompt: L("x"), options: [{ id: "A", text: L("1"), score: 1 }, { id: "E", text: L("5"), score: 5 }] }],
    },
    mcqSection("logic"),
    mcqSection("numerical"),
    mcqSection("communication"),
    // Two stage-sections sharing one weight group (like CPS stages).
    { ...mcqSection("stage1", "role_specific"), items: [{ item_id: "s1_q", type: "mcq", prompt: L("s1"), options: [{ id: "A", text: L("best"), score: 3 }, { id: "B", text: L("bad"), score: 0 }] }] },
    { ...mcqSection("stage2", "role_specific"), items: [{ item_id: "s2_q", type: "mcq", prompt: L("s2"), options: [{ id: "A", text: L("best"), score: 3 }, { id: "B", text: L("mid"), score: 1 }] }] },
  ],
};

const CONFIG: ScoringConfig = {
  bands: BANDS,
  roles: { ai_engineer: { weights: { logic: 0.3, numerical: 0.2, communication: 0.2, role_specific: 0.3 } } },
};
const tmpl = (g: string, b: string) => `${g}:${b}`;

describe("CPS band thresholds", () => {
  it("maps percentage to the right band at every boundary", () => {
    expect(bandFor(80, BANDS)).toBe("Exceptional");
    expect(bandFor(79, BANDS)).toBe("Strong");
    expect(bandFor(60, BANDS)).toBe("Strong");
    expect(bandFor(59, BANDS)).toBe("Threshold");
    expect(bandFor(45, BANDS)).toBe("Threshold");
    expect(bandFor(44, BANDS)).toBe("Below");
  });
});

describe("weighted-composite scoring with weight groups", () => {
  // logic 100, numerical 50, communication 0, role_specific: (3+1)/6 = 67
  const responses = [
    { itemId: "b5_1", rawScore: 5 }, // must NOT leak into the composite
    { itemId: "logic_1", rawScore: 1 }, { itemId: "logic_2", rawScore: 1 },
    { itemId: "numerical_1", rawScore: 1 }, { itemId: "numerical_2", rawScore: 0 },
    { itemId: "communication_1", rawScore: 0 }, { itemId: "communication_2", rawScore: 0 },
    { itemId: "s1_q", rawScore: 3 },
    { itemId: "s2_q", rawScore: 1 },
  ];
  const r = scoreSession({ assessment: ASSESSMENT, responses, roleKey: "ai_engineer", scoring: CONFIG, template: tmpl });

  it("aggregates stage-sections into their weight group", () => {
    expect(r.sectionScores).toEqual({ logic: 100, numerical: 50, communication: 0, role_specific: 67 });
    expect("big_five" in r.sectionScores).toBe(false);
  });
  it("computes the weighted composite (0.3·100+0.2·50+0.2·0+0.3·67 = 60.1 → 60, Strong)", () => {
    expect(r.composite).toBe(60);
    expect(r.compositeBand).toBe("Strong");
  });
  it("ranks strengths (top 2) and development areas (bottom 2) with templated text", () => {
    expect(r.strengths.map((e) => e.section)).toEqual(["logic", "role_specific"]);
    expect(r.developmentAreas.map((e) => e.section)).toEqual(["communication", "numerical"]);
    expect(r.strengths[0].text).toBe("logic:Exceptional");
    expect(r.developmentAreas[0].text).toBe("communication:Below");
  });
  it("scores missing responses as 0", () => {
    const partial = scoreSession({ assessment: ASSESSMENT, responses: [{ itemId: "logic_1", rawScore: 1 }], roleKey: "ai_engineer", scoring: CONFIG, template: tmpl });
    expect(partial.sectionScores.logic).toBe(50);
    expect(partial.sectionScores.role_specific).toBe(0);
  });
});

describe("composite normalisation", () => {
  it("uses DB weights when given and rescales over the groups the test has", () => {
    // role_judgment is weighted but absent from this test → ignored, not counted as 0.
    const r = scoreSession({
      assessment: ASSESSMENT,
      responses: [{ itemId: "logic_1", rawScore: 1 }, { itemId: "logic_2", rawScore: 1 }],
      roleKey: "ai_engineer",
      weights: { logic: 0.5, role_judgment: 0.5 },
      scoring: CONFIG,
      template: tmpl,
    });
    expect(r.composite).toBe(100);
  });
});

describe("open-ended answers awaiting grading", () => {
  it("leaves pending answers out of both points and maximum", () => {
    // logic has 2 items; one answered right, the other pending → 1/1 = 100, not 50.
    const r = scoreSession({
      assessment: ASSESSMENT,
      responses: [{ itemId: "logic_1", rawScore: 1 }, { itemId: "logic_2", rawScore: 0, pending: true }],
      roleKey: "ai_engineer",
      scoring: CONFIG,
      template: tmpl,
    });
    expect(r.sectionScores.logic).toBe(100);
  });
});
