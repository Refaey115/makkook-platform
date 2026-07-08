import { describe, it, expect } from "vitest";
import {
  publicSection,
  itemMaxScore,
  scoreForChoice,
  resolveGenerated,
  applyGenerated,
  type ContentSection,
  type Assessment,
} from "./content";

const L = (en: string, ar = en) => ({ en, ar });

const SECTION: ContentSection = {
  section_id: "stage1",
  title: L("Vendor Negotiation"),
  time_limit_seconds: 120,
  weight_group: "role_specific",
  intro: L("Scenario intro"),
  competency: L("Vendor Negotiation"),
  stage: 1,
  items: [
    {
      item_id: "s1_q",
      type: "mcq",
      prompt: L("What first?"),
      options: [
        { id: "A", text: L("Best"), score: 3, rationale: L("why best") },
        { id: "B", text: L("Bad"), score: 0, rationale: L("why bad") },
      ],
    },
  ],
};

describe("candidate bundle safety (§4.4)", () => {
  it("publicSection strips score AND rationale — options carry only id+text", () => {
    const pub = publicSection(SECTION);
    for (const item of pub.items) {
      for (const opt of item.options) {
        expect(Object.keys(opt).sort()).toEqual(["id", "text"]);
      }
      expect("generator" in item).toBe(false);
    }
    expect(JSON.stringify(pub)).not.toContain("rationale");
    expect(JSON.stringify(pub)).not.toContain("score");
  });

  it("server-side score lookup finds the graded value", () => {
    expect(scoreForChoice(SECTION.items[0], "A")).toBe(3);
    expect(scoreForChoice(SECTION.items[0], "B")).toBe(0);
    expect(scoreForChoice(SECTION.items[0], "Z")).toBe(0);
    expect(itemMaxScore(SECTION.items[0])).toBe(3);
  });
});

describe("parameterized numeric generator (CPS spec §3.1)", () => {
  const assessment: Assessment = {
    role_key: "admin",
    languages: ["en", "ar"],
    default_language: "en",
    sections: [
      {
        section_id: "pstage",
        title: L("Financial Accuracy"),
        time_limit_seconds: 120,
        weight_group: "role_specific",
        items: [
          {
            item_id: "p_q",
            type: "parameterized_numeric",
            prompt: L(""),
            options: [],
            generator: {
              variables: {
                BASE: "randint(460,520) * 1000",
                E1: "randint(3,5) * 1000",
                DUP: "randint(11,14)*1000 + randint(0,9)*100",
                ADV: "2000",
                CORRECT: "BASE + E1 - DUP + ADV",
              },
              question_template: L("Total is {BASE}. Missing {E1}. Correct?", "الإجمالي {BASE}"),
              options_template: [
                { value: "CORRECT", score: 3, rationale: L("all three fixed") },
                { value: "BASE + E1 - DUP", score: 2 },
                { value: "BASE + E1", score: 1 },
                { value: "BASE - DUP - ADV", score: 0 },
              ],
              unit: L("EGP", "ج"),
            },
          },
        ],
      },
    ],
  };

  it("is deterministic given an injected RNG, respects randint bounds, and computes arithmetic", () => {
    const rng = () => 0; // always the lower bound
    const gen = resolveGenerated(assessment, rng);
    const g = gen["p_q"];
    // BASE=460000, E1=3000, DUP=11000+0=11000, ADV=2000 → CORRECT=454000
    expect(g.options[0].text.en).toBe("454,000 EGP");
    expect(g.options[0].score).toBe(3);
    expect(g.options[1].text.en).toBe("452,000 EGP"); // BASE+E1-DUP
    expect(g.prompt.en).toContain("460,000");
    expect(g.prompt.ar).toContain("460,000");
    expect(g.options[3].text.ar).toBe("447,000 ج"); // BASE-DUP-ADV with AR unit
  });

  it("applyGenerated merges the concrete values so scoring works on real options", () => {
    const gen = resolveGenerated(assessment, () => 0);
    const merged = applyGenerated(assessment, gen);
    const item = merged.sections[0].items[0];
    expect(item.options.length).toBe(4);
    expect(itemMaxScore(item)).toBe(3);
    expect(scoreForChoice(item, "A")).toBe(3);
  });

  it("rejects non-arithmetic expressions", () => {
    const evil: Assessment = JSON.parse(JSON.stringify(assessment));
    evil.sections[0].items[0].generator!.variables.BASE = "process.exit(1)";
    expect(() => resolveGenerated(evil, () => 0)).toThrow(/Unsafe/);
  });
});
