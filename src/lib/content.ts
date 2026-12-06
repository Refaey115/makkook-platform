import { readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";

/**
 * Per-role assessment content — one editable JSON file per role under
 * content/assessments/ (read on every request, so edits apply live). See
 * content/CONTENT_GUIDE.md for the authoring guide.
 *
 * Bilingual: every text field is { en, ar }; candidates toggle EN/AR (default EN,
 * AR renders RTL). The server strips scores/rationale before anything reaches the
 * candidate (§4.4) — answer keys never enter the candidate bundle.
 *
 * Item types:
 *  - mcq         — options carry graded scores (0/1 or 0–3 partial credit)
 *  - likert      — 1–5 agreement options (Big Five work-style items, OCEAN-tagged)
 *  - parameterized_numeric — generated fresh per candidate from `generator`
 *  - open        — free-text answer, graded 0..max_score by a recruiter
 */

const CONTENT_DIR = path.join(process.cwd(), "content", "assessments");

/** Localized text. */
export interface LText {
  en: string;
  ar: string;
}

export interface ContentOption {
  id: string;
  text: LText;
  score: number; // answer key / grade — server-only
  rationale?: LText; // interviewer-only explanation
}

/** Per-candidate numeric generator (CPS spec §3.1). */
export interface GeneratorSpec {
  /** Evaluated in order; may reference earlier vars. e.g. "randint(460,520) * 1000" */
  variables: Record<string, string>;
  /** Templates with {VAR} placeholders (numbers formatted with separators). */
  question_template: LText;
  options_template: { value: string; score: number; rationale?: LText }[];
  /** Currency/unit suffix appended to option numbers. */
  unit?: LText;
}

export interface ContentItem {
  item_id: string;
  type: "mcq" | "likert" | "parameterized_numeric" | "open";
  prompt: LText;
  options: ContentOption[]; // [] for open-ended
  /** OCEAN tag for likert items: O | C | E | A | N */
  domain?: string;
  generator?: GeneratorSpec;
  /** Open-ended: top grade (default 3) and grader guidance (interviewer-only). */
  max_score?: number;
  grading_guide?: LText;
}

export interface ContentSection {
  section_id: string;
  title: LText;
  time_limit_seconds: number;
  /** false = shown but excluded from the 0–100 composite (Big Five). Default true. */
  scored?: boolean;
  /** Sections sharing a weight_group are scored together (e.g. all CPS stages → "role_specific"). */
  weight_group?: string;
  /** CPS metadata */
  scenario_id?: string;
  scenario_title?: LText;
  intro?: LText; // stays visible above the question(s)
  competency?: LText;
  stage?: number;
  items: ContentItem[];
}

export interface Assessment {
  role_key: string;
  languages: string[]; // ["en","ar"]
  default_language: string; // "en"
  sections: ContentSection[];
}

// ── Candidate-safe shapes (no score / rationale / generator) ─────────────────
export interface PublicOption {
  id: string;
  text: LText;
}
export interface PublicItem {
  item_id: string;
  type: string;
  prompt: LText;
  options: PublicOption[];
}
export interface PublicSection {
  section_id: string;
  title: LText;
  time_limit_seconds: number;
  intro?: LText;
  scenario_title?: LText;
  competency?: LText;
  stage?: number;
  items: PublicItem[];
}

// Parsed-file cache keyed by mtime: hand-edits still apply live (the mtime
// changes), but repeat requests skip the re-read/parse (perf).
const assessmentCache = new Map<string, { mtimeMs: number; value: Assessment }>();

export function loadAssessment(roleKey: string): Assessment {
  const file = path.join(CONTENT_DIR, `${roleKey}.json`);
  const mtimeMs = statSync(file).mtimeMs;
  const cached = assessmentCache.get(roleKey);
  if (cached && cached.mtimeMs === mtimeMs) return cached.value;
  const value = JSON.parse(readFileSync(file, "utf8")) as Assessment;
  assessmentCache.set(roleKey, { mtimeMs, value });
  return value;
}

/** Stable content hash, snapshotted onto the session at start (audit). */
export function contentVersion(a: Assessment): string {
  return "ct-" + createHash("sha256").update(JSON.stringify(a)).digest("hex").slice(0, 8);
}

/** A section with all answer-key material removed — safe for the candidate client. */
export function publicSection(section: ContentSection): PublicSection {
  return {
    section_id: section.section_id,
    title: section.title,
    time_limit_seconds: section.time_limit_seconds,
    intro: section.intro,
    scenario_title: section.scenario_title,
    competency: section.competency,
    stage: section.stage,
    items: section.items.map((it) => ({
      item_id: it.item_id,
      type: it.type,
      prompt: it.prompt,
      options: it.options.map((o) => ({ id: o.id, text: o.text })),
    })),
  };
}

/** Max attainable score for an item (top option). */
export function itemMaxScore(item: ContentItem): number {
  if (item.type === "open") return item.max_score ?? 3;
  return Math.max(0, ...item.options.map((o) => o.score));
}

/** Server-side score lookup for a chosen option (never trust the client, §4.4). */
export function scoreForChoice(item: ContentItem, optionId: string): number {
  return item.options.find((o) => o.id === optionId)?.score ?? 0;
}

// ── Parameterized numeric stages (per-candidate values, CPS spec §3.1) ────────

const fmt = (n: number) => n.toLocaleString("en-US");

/** Evaluate a generator expression: resolve randint(a,b), substitute known vars,
 *  then arithmetic-only eval (validated — no arbitrary code). */
function evalExpr(expr: string, vars: Record<string, number>, rng: () => number): number {
  let e = expr.replace(/randint\(\s*(-?\d+)\s*,\s*(-?\d+)\s*\)/g, (_m, a, b) => {
    const lo = Number(a);
    const hi = Number(b);
    return String(lo + Math.floor(rng() * (hi - lo + 1)));
  });
  // Longest names first so E1 doesn't clobber E10.
  for (const name of Object.keys(vars).sort((a, b) => b.length - a.length)) {
    e = e.split(name).join(String(vars[name]));
  }
  if (!/^[\d\s+\-*/().]+$/.test(e)) throw new Error(`Unsafe generator expression: ${expr}`);
  // eslint-disable-next-line no-new-func
  return Math.round(new Function(`return (${e});`)() as number);
}

export interface GeneratedItem {
  prompt: LText;
  options: { id: string; text: LText; score: number; rationale?: LText }[];
}
export type GeneratedMap = Record<string, GeneratedItem>;

/** Resolve every parameterized item to concrete values (persisted per session so
 *  the interviewer sees the exact numbers the candidate saw). */
export function resolveGenerated(assessment: Assessment, rng: () => number = Math.random): GeneratedMap {
  const out: GeneratedMap = {};
  for (const section of assessment.sections) {
    for (const item of section.items) {
      if (item.type !== "parameterized_numeric" || !item.generator) continue;
      const g = item.generator;
      const vars: Record<string, number> = {};
      for (const [name, expr] of Object.entries(g.variables)) {
        vars[name] = evalExpr(expr, vars, rng);
      }
      const substitute = (t: string) =>
        t.replace(/\{([A-Z0-9_]+)\}/g, (_m, name) => (name in vars ? fmt(vars[name]) : `{${name}}`));
      const ids = ["A", "B", "C", "D", "E", "F"];
      out[item.item_id] = {
        prompt: { en: substitute(g.question_template.en), ar: substitute(g.question_template.ar) },
        options: g.options_template.map((ot, i) => {
          const v = evalExpr(ot.value, vars, rng);
          return {
            id: ids[i],
            text: {
              en: `${fmt(v)}${g.unit ? ` ${g.unit.en}` : ""}`,
              ar: `${fmt(v)}${g.unit ? ` ${g.unit.ar}` : ""}`,
            },
            score: ot.score,
            rationale: ot.rationale,
          };
        }),
      };
    }
  }
  return out;
}

/** The concrete assessment a given session sees: static content with the
 *  session's generated items merged in. */
export function applyGenerated(assessment: Assessment, generated: GeneratedMap | undefined): Assessment {
  if (!generated || Object.keys(generated).length === 0) return assessment;
  return {
    ...assessment,
    sections: assessment.sections.map((s) => ({
      ...s,
      items: s.items.map((it) => {
        const gen = generated[it.item_id];
        if (!gen) return it;
        return { ...it, prompt: gen.prompt, options: gen.options };
      }),
    })),
  };
}
