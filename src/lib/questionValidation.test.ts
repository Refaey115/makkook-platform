import { describe, it, expect } from "vitest";
import { QuestionInputZ, toStoredOptions, firstError } from "./questionValidation";

const opt = (textEn: string, score: number, rationaleEn = "") => ({ textEn, textAr: "", score, rationaleEn, rationaleAr: "" });

describe("question editor validation", () => {
  it("accepts a valid multiple-choice question", () => {
    const r = QuestionInputZ.safeParse({ type: "mcq", promptEn: "Q?", promptAr: "", options: [opt("Good", 3, "why"), opt("Bad", 0)] });
    expect(r.success).toBe(true);
  });

  it("rejects fewer than 2 answers", () => {
    const r = QuestionInputZ.safeParse({ type: "mcq", promptEn: "Q?", promptAr: "", options: [opt("Only", 3)] });
    expect(r.success).toBe(false);
    if (!r.success) expect(firstError(r.error)).toBe("Add at least 2 answers.");
  });

  it("rejects a question where no answer scores", () => {
    const r = QuestionInputZ.safeParse({ type: "mcq", promptEn: "Q?", promptAr: "", options: [opt("A", 0), opt("B", 0)] });
    expect(r.success).toBe(false);
    if (!r.success) expect(firstError(r.error)).toBe("At least one answer must score above 0.");
  });

  it("rejects empty English prompt and empty answer text", () => {
    expect(QuestionInputZ.safeParse({ type: "mcq", promptEn: "  ", promptAr: "", options: [opt("A", 1), opt("B", 0)] }).success).toBe(false);
    expect(QuestionInputZ.safeParse({ type: "mcq", promptEn: "Q", promptAr: "", options: [opt("", 1), opt("B", 0)] }).success).toBe(false);
  });

  it("accepts an open-ended question and bounds its max grade", () => {
    expect(QuestionInputZ.safeParse({ type: "open", promptEn: "Explain", promptAr: "", guideEn: "", guideAr: "", maxScore: 3 }).success).toBe(true);
    expect(QuestionInputZ.safeParse({ type: "open", promptEn: "Explain", promptAr: "", guideEn: "", guideAr: "", maxScore: 0 }).success).toBe(false);
  });

  it("stores options with ids A–F and rationale only when written", () => {
    const stored = toStoredOptions([opt("Good", 3, "why"), opt("Bad", 0)]);
    expect(stored).toEqual([
      { id: "A", text: { en: "Good", ar: "" }, score: 3, rationale: { en: "why", ar: "" } },
      { id: "B", text: { en: "Bad", ar: "" }, score: 0 },
    ]);
  });
});
