// Pure conversion between assessment content (the shape the runner, scoring and
// report already use) and question-bank DB rows. No DB access here, so it is
// unit-tested and also used by the importer (prisma/import-content.ts) — keep
// imports relative (no "@/").
//
// Postgres JSONB re-sorts object keys, so everything order-sensitive is stored as
// ordered data (generator variables as [name, expr] pairs) and every object is
// rebuilt here in a fixed key order. That keeps the assembled assessment — and
// its content hash — identical to the original JSON files.

import type { Assessment, ContentItem, ContentOption, ContentSection, GeneratorSpec, LText } from "./content";

export const SHARED_SECTION_KEYS = ["big_five", "logic", "communication"] as const;

export interface SectionMeta {
  scenario_id?: string;
  scenario_title?: LText;
  intro?: LText;
  competency?: LText;
  stage?: number;
}

export interface StoredGenerator {
  variables: [string, string][];
  question_template: LText;
  options_template: { value: string; score: number; rationale?: LText }[];
  unit?: LText;
}

export interface SectionRow {
  id: string;
  key: string;
  ownerRoleKey: string | null;
  titleEn: string;
  titleAr: string;
  timeLimitSec: number;
  scored: boolean;
  weightGroup: string | null;
  meta: SectionMeta | null;
}

export interface QuestionRow {
  sectionId: string;
  itemKey: string;
  type: string;
  promptEn: string;
  promptAr: string;
  options: ContentOption[];
  domain: string | null;
  generator: StoredGenerator | null;
  gradingGuide: LText | null;
  maxScore: number | null;
  sortOrder: number;
  enabled: boolean;
}

export interface LinkRow {
  sectionId: string;
  sortOrder: number;
  enabled: boolean;
  timeLimitSec: number | null;
  excludedItemKeys: string[];
}

const lt = (t: LText): LText => ({ en: t.en, ar: t.ar });

function option(o: ContentOption): ContentOption {
  const out: ContentOption = { id: o.id, text: lt(o.text), score: o.score };
  if (o.rationale) out.rationale = lt(o.rationale);
  return out;
}

export function storeGenerator(g: GeneratorSpec): StoredGenerator {
  const out: StoredGenerator = {
    variables: Object.entries(g.variables),
    question_template: lt(g.question_template),
    options_template: g.options_template.map((o) => {
      const ot: StoredGenerator["options_template"][number] = { value: o.value, score: o.score };
      if (o.rationale) ot.rationale = lt(o.rationale);
      return ot;
    }),
  };
  if (g.unit) out.unit = lt(g.unit);
  return out;
}

function loadGenerator(g: StoredGenerator): GeneratorSpec {
  const out: GeneratorSpec = {
    variables: Object.fromEntries(g.variables),
    question_template: lt(g.question_template),
    options_template: g.options_template.map((o) => {
      const ot: GeneratorSpec["options_template"][number] = { value: o.value, score: o.score };
      if (o.rationale) ot.rationale = lt(o.rationale);
      return ot;
    }),
  };
  if (g.unit) out.unit = lt(g.unit);
  return out;
}

export function sectionMeta(s: ContentSection): SectionMeta | null {
  const m: SectionMeta = {};
  if (s.scenario_id !== undefined) m.scenario_id = s.scenario_id;
  if (s.scenario_title) m.scenario_title = s.scenario_title;
  if (s.intro) m.intro = s.intro;
  if (s.competency) m.competency = s.competency;
  if (s.stage !== undefined) m.stage = s.stage;
  return Object.keys(m).length ? m : null;
}

/** One content item → a question row (sectionId filled in by the caller). */
export function itemToRow(item: ContentItem, sortOrder: number): Omit<QuestionRow, "sectionId"> {
  return {
    itemKey: item.item_id,
    type: item.type,
    promptEn: item.prompt.en,
    promptAr: item.prompt.ar,
    options: item.options.map(option),
    domain: item.domain ?? null,
    generator: item.generator ? storeGenerator(item.generator) : null,
    gradingGuide: item.grading_guide ?? null,
    maxScore: item.max_score ?? null,
    sortOrder,
    enabled: true,
  };
}

function rowToItem(q: QuestionRow): ContentItem {
  const item = { item_id: q.itemKey, type: q.type } as ContentItem;
  if (q.domain) item.domain = q.domain;
  item.prompt = { en: q.promptEn, ar: q.promptAr };
  item.options = (q.options ?? []).map(option);
  if (q.generator) item.generator = loadGenerator(q.generator);
  if (q.type === "open") {
    item.max_score = q.maxScore ?? 3;
    if (q.gradingGuide) item.grading_guide = lt(q.gradingGuide);
  }
  return item;
}

/**
 * Assemble a role's assessment from its links, sections and questions — enabled
 * links in order, enabled questions in order, minus per-role exclusions. Sections
 * left with no questions are dropped.
 */
export function assembleAssessment(
  roleKey: string,
  links: LinkRow[],
  sections: SectionRow[],
  questions: QuestionRow[],
): Assessment {
  const sectionById = new Map(sections.map((s) => [s.id, s]));
  const bySection = new Map<string, QuestionRow[]>();
  for (const q of questions) {
    if (!q.enabled) continue;
    const list = bySection.get(q.sectionId) ?? [];
    list.push(q);
    bySection.set(q.sectionId, list);
  }

  const out: ContentSection[] = [];
  for (const link of [...links].sort((a, b) => a.sortOrder - b.sortOrder)) {
    if (!link.enabled) continue;
    const s = sectionById.get(link.sectionId);
    if (!s) continue;
    const excluded = new Set(link.excludedItemKeys);
    const items = (bySection.get(s.id) ?? [])
      .filter((q) => !excluded.has(q.itemKey))
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map(rowToItem);
    if (!items.length) continue;

    const section = {
      section_id: s.key,
      title: { en: s.titleEn, ar: s.titleAr },
      time_limit_seconds: link.timeLimitSec ?? s.timeLimitSec,
    } as ContentSection;
    if (!s.scored) section.scored = false;
    if (s.weightGroup) section.weight_group = s.weightGroup;
    const m = s.meta;
    if (m?.scenario_id !== undefined) section.scenario_id = m.scenario_id;
    if (m?.scenario_title) section.scenario_title = lt(m.scenario_title);
    if (m?.intro) section.intro = lt(m.intro);
    if (m?.competency) section.competency = lt(m.competency);
    if (m?.stage !== undefined) section.stage = m.stage;
    section.items = items;
    out.push(section);
  }

  return { role_key: roleKey, languages: ["en", "ar"], default_language: "en", sections: out };
}
