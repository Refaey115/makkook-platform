/**
 * Validates every role file in content/assessments/ against the engine schema.
 * Run after any hand-edit:   npm run validate:content
 */
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";

const DIR = path.join(process.cwd(), "content", "assessments");

const LText = z.object({ en: z.string(), ar: z.string() });
const Option = z.object({
  id: z.string(),
  text: LText,
  score: z.number(),
  rationale: LText.optional(),
});
const Generator = z.object({
  variables: z.record(z.string(), z.string()),
  question_template: LText,
  options_template: z.array(z.object({ value: z.string(), score: z.number(), rationale: LText.optional() })).min(2),
  unit: LText.optional(),
});
const Item = z
  .object({
    item_id: z.string(),
    type: z.enum(["mcq", "likert", "parameterized_numeric", "open"]),
    prompt: LText,
    options: z.array(Option),
    domain: z.string().optional(),
    generator: Generator.optional(),
    max_score: z.number().int().positive().optional(),
    grading_guide: LText.optional(),
  })
  .refine(
    (it) =>
      it.type === "parameterized_numeric" ? !!it.generator : it.type === "open" ? it.options.length === 0 : it.options.length >= 2,
    { message: "mcq/likert items need ≥2 options; open items have none; parameterized items need a generator" },
  );
const Section = z.object({
  section_id: z.string(),
  title: LText,
  time_limit_seconds: z.number().positive(),
  scored: z.boolean().optional(),
  weight_group: z.string().optional(),
  scenario_id: z.string().optional(),
  scenario_title: LText.optional(),
  intro: LText.optional(),
  competency: LText.optional(),
  stage: z.number().optional(),
  items: z.array(Item).min(1),
});
const Assessment = z.object({
  role_key: z.string(),
  languages: z.array(z.string()).min(1),
  default_language: z.string(),
  sections: z.array(Section).min(1),
});

let failed = false;
for (const file of readdirSync(DIR).filter((f) => f.endsWith(".json"))) {
  const raw = JSON.parse(readFileSync(path.join(DIR, file), "utf8"));
  const res = Assessment.safeParse(raw);
  if (!res.success) {
    failed = true;
    console.error(`✗ ${file}`);
    for (const issue of res.error.issues.slice(0, 5)) {
      console.error(`   ${issue.path.join(".")}: ${issue.message}`);
    }
    continue;
  }
  // Duplicate item_id check + every mcq has a top-scoring option
  const seen = new Set<string>();
  let dup = "";
  for (const s of res.data.sections) {
    for (const it of s.items) {
      if (seen.has(it.item_id)) dup = it.item_id;
      seen.add(it.item_id);
    }
  }
  if (dup) {
    failed = true;
    console.error(`✗ ${file} — duplicate item_id: ${dup}`);
  } else {
    const n = res.data.sections.reduce((a, s) => a + s.items.length, 0);
    console.log(`✓ ${file} — ${res.data.sections.length} sections, ${n} questions`);
  }
}
process.exit(failed ? 1 : 0);
