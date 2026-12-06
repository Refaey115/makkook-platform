import { describe, it, expect } from "vitest";
import { readdirSync } from "node:fs";
import path from "node:path";
import { loadAssessment, contentVersion, itemMaxScore, type Assessment } from "./content";
import { assembleAssessment, itemToRow, sectionMeta, type LinkRow, type QuestionRow, type SectionRow } from "./questionBank";

/** Postgres JSONB re-sorts object keys — simulate it so the test proves the
 *  assembler rebuilds a stable order. */
function jsonb<T>(v: T): T {
  if (Array.isArray(v)) return v.map(jsonb) as T;
  if (v && typeof v === "object")
    return Object.fromEntries(
      Object.keys(v as object)
        .sort((a, b) => a.length - b.length || (a < b ? -1 : 1))
        .map((k) => [k, jsonb((v as Record<string, unknown>)[k])]),
    ) as T;
  return v;
}

/** Turn an assessment into rows the way the importer does (each section owned). */
function toRows(a: Assessment) {
  const sections: SectionRow[] = [];
  const questions: QuestionRow[] = [];
  const links: LinkRow[] = [];
  a.sections.forEach((s, idx) => {
    const id = `sec${idx}`;
    sections.push({
      id,
      key: s.section_id,
      ownerRoleKey: a.role_key,
      titleEn: s.title.en,
      titleAr: s.title.ar,
      timeLimitSec: s.time_limit_seconds,
      scored: s.scored !== false,
      weightGroup: s.weight_group ?? null,
      meta: jsonb(sectionMeta(s)),
    });
    s.items.forEach((it, i) => questions.push(jsonb({ sectionId: id, ...itemToRow(it, i) })));
    links.push({ sectionId: id, sortOrder: idx, enabled: true, timeLimitSec: null, excludedItemKeys: [] });
  });
  return { sections, questions, links };
}

const roles = readdirSync(path.join(process.cwd(), "content", "assessments"))
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.replace(/\.json$/, ""));

describe("question bank round-trip", () => {
  it.each(roles)("%s: DB rows reassemble to the identical assessment (same hash)", (role) => {
    const file = loadAssessment(role);
    const { sections, questions, links } = toRows(file);
    const rebuilt = assembleAssessment(role, links, sections, questions);
    expect(JSON.stringify(rebuilt)).toBe(JSON.stringify(file));
    expect(contentVersion(rebuilt)).toBe(contentVersion(file));
  });

  it("skips disabled questions, disabled links, excluded items; applies time override and order", () => {
    const file = loadAssessment("ai_engineer");
    const { sections, questions, links } = toRows(file);
    const logicIdx = file.sections.findIndex((s) => s.section_id === "logic");
    const logicId = `sec${logicIdx}`;
    const firstLogic = questions.find((q) => q.sectionId === logicId)!;
    firstLogic.enabled = false;
    const link = links.find((l) => l.sectionId === logicId)!;
    link.timeLimitSec = 99;
    const second = questions.filter((q) => q.sectionId === logicId)[1];
    link.excludedItemKeys = [second.itemKey];
    links.find((l) => l.sectionId === "sec0")!.enabled = false; // big_five off
    links.find((l) => l.sectionId === logicId)!.sortOrder = 100; // move logic last

    const a = assembleAssessment("ai_engineer", links, sections, questions);
    expect(a.sections.map((s) => s.section_id)).not.toContain("big_five");
    const logic = a.sections[a.sections.length - 1];
    expect(logic.section_id).toBe("logic");
    expect(logic.time_limit_seconds).toBe(99);
    expect(logic.items.map((i) => i.item_id)).not.toContain(firstLogic.itemKey);
    expect(logic.items.map((i) => i.item_id)).not.toContain(second.itemKey);
    expect(logic.items).toHaveLength(file.sections[logicIdx].items.length - 2);
  });

  it("drops sections whose questions are all disabled", () => {
    const file = loadAssessment("hr");
    const { sections, questions, links } = toRows(file);
    for (const q of questions) if (q.sectionId === "sec1") q.enabled = false;
    const a = assembleAssessment("hr", links, sections, questions);
    expect(a.sections).toHaveLength(file.sections.length - 1);
  });

  it("open-ended questions carry max score (default 3) and grading guide", () => {
    const row: QuestionRow = {
      sectionId: "s",
      itemKey: "op_1",
      type: "open",
      promptEn: "Describe…",
      promptAr: "اشرح…",
      options: [],
      domain: null,
      generator: null,
      gradingGuide: { en: "Look for X", ar: "ابحث عن X" },
      maxScore: null,
      sortOrder: 0,
      enabled: true,
    };
    const sec: SectionRow = { id: "s", key: "open", ownerRoleKey: "hr", titleEn: "Open", titleAr: "مفتوح", timeLimitSec: 300, scored: true, weightGroup: "role_judgment", meta: null };
    const a = assembleAssessment("hr", [{ sectionId: "s", sortOrder: 0, enabled: true, timeLimitSec: null, excludedItemKeys: [] }], [sec], [row]);
    const item = a.sections[0].items[0];
    expect(item.type).toBe("open");
    expect(item.grading_guide?.en).toBe("Look for X");
    expect(itemMaxScore(item)).toBe(3);
  });
});
