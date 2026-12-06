import { z } from "zod";
import type { ContentOption } from "./content";

// Validation for the admin question editor. Pure (unit-tested); the server
// action re-validates everything the browser sends.

const OPTION_IDS = ["A", "B", "C", "D", "E", "F"];

const text = (max: number) => z.string().trim().max(max);

const OptionZ = z.object({
  textEn: text(500).min(1, "Every answer needs English text."),
  textAr: text(500),
  score: z.coerce.number().int("Scores must be whole numbers.").min(0).max(10),
  rationaleEn: text(1000),
  rationaleAr: text(1000),
});

const PromptZ = {
  promptEn: text(2000).min(1, "The question needs English text."),
  promptAr: text(2000),
};

export const QuestionInputZ = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("mcq"),
    ...PromptZ,
    options: z.array(OptionZ).min(2, "Add at least 2 answers.").max(6, "At most 6 answers."),
  }),
  z.object({
    type: z.literal("open"),
    ...PromptZ,
    guideEn: text(2000),
    guideAr: text(2000),
    maxScore: z.coerce.number().int().min(1, "Max grade must be 1–10.").max(10, "Max grade must be 1–10."),
  }),
  // Likert (work style) items share one fixed answer scale: only the wording is editable.
  z.object({ type: z.literal("likert"), ...PromptZ }),
]).superRefine((q, ctx) => {
  if (q.type === "mcq" && !q.options.some((o) => o.score > 0))
    ctx.addIssue({ code: z.ZodIssueCode.custom, message: "At least one answer must score above 0.", path: ["options"] });
});
export type QuestionInput = z.infer<typeof QuestionInputZ>;

/** Editor options → stored options (ids A–F in order; rationale only if written). */
export function toStoredOptions(options: z.infer<typeof OptionZ>[]): ContentOption[] {
  return options.map((o, i) => {
    const out: ContentOption = { id: OPTION_IDS[i], text: { en: o.textEn, ar: o.textAr }, score: o.score };
    if (o.rationaleEn || o.rationaleAr) out.rationale = { en: o.rationaleEn, ar: o.rationaleAr };
    return out;
  });
}

/** First validation message, for showing to the admin. */
export function firstError(e: z.ZodError): string {
  return e.issues[0]?.message ?? "Please check the question.";
}
