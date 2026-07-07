import { describe, it, expect } from "vitest";
import { publicSection, itemMaxScore, scoreForChoice, type ContentSection } from "./content";

const SECTION: ContentSection = {
  section_id: "logic",
  title: "Logic",
  time_limit_seconds: 600,
  items: [
    {
      item_id: "L1",
      type: "mcq",
      prompt: "pick the right one",
      options: [
        { id: "A", text: "correct", score: 1 },
        { id: "B", text: "wrong", score: 0 },
      ],
    },
  ],
};

describe("candidate bundle safety (spec §4.4)", () => {
  it("publicSection strips the answer key — no option carries a score", () => {
    const pub = publicSection(SECTION);
    for (const item of pub.items) {
      for (const opt of item.options) {
        expect(Object.keys(opt)).toEqual(["id", "text"]);
        expect("score" in opt).toBe(false);
      }
    }
  });

  it("server-side score lookup finds the keyed value", () => {
    expect(scoreForChoice(SECTION.items[0], "A")).toBe(1);
    expect(scoreForChoice(SECTION.items[0], "B")).toBe(0);
    expect(scoreForChoice(SECTION.items[0], "Z")).toBe(0);
  });

  it("itemMaxScore is the top option score", () => {
    expect(itemMaxScore(SECTION.items[0])).toBe(1);
  });
});
