/**
 * Composes the per-role assessment files from the authored banks in
 * scripts/content-data/ plus the CPS source (content/source/makkook_cps_source.json,
 * Arabic preserved byte-exact) → content/assessments/{role}.json.
 *
 *   npx tsx scripts/build-content.ts
 *
 * The generated files are self-contained and hand-editable afterwards (the app
 * reads them per request — edits apply live). See content/CONTENT_GUIDE.md.
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import path from "node:path";
import { B5_ITEMS, LIKERT_LABELS } from "./content-data/bigfive";
import { LOGIC, COMMUNICATION, type MCQ } from "./content-data/general";
import { AI_ENGINEER, TECH_LEAD, type GradedItem } from "./content-data/judgment-tech";
import { HR, CTO } from "./content-data/judgment-biz";
import { SOFTWARE_ENGINEER, SOFTWARE_ENGINEER_OPEN, type OpenItem } from "./content-data/judgment-software";
import {
  PRESALES_ENGINEER,
  PRESALES_ENGINEER_OPEN,
  SALES,
  SALES_OPEN,
  MARKETING,
  MARKETING_OPEN,
} from "./content-data/judgment-commercial";
import { ADMIN_EN_OVERLAY, ADMIN_NEW, type SourceScenarioEn, type NewScenario } from "./content-data/cps-admin";
import { BD_EN_OVERLAY, BD_NEW } from "./content-data/cps-bd";

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(ROOT, "content", "assessments");
const IDS = ["A", "B", "C", "D", "E", "F"];

// ── Section builders ──────────────────────────────────────────────────────────

function bigFiveSection() {
  return {
    section_id: "big_five",
    title: { en: "Work Style", ar: "أسلوب العمل" },
    time_limit_seconds: 600,
    scored: false,
    items: B5_ITEMS.map((it) => ({
      item_id: it.id,
      type: "likert",
      domain: it.domain,
      prompt: { en: it.en, ar: it.ar },
      options: LIKERT_LABELS.map((l, i) => ({
        id: IDS[i],
        text: { en: l.en, ar: l.ar },
        // 1..5; reverse-keyed items score 5..1
        score: it.keyed === "plus" ? i + 1 : 5 - i,
      })),
    })),
  };
}

function mcqSection(sectionId: string, title: { en: string; ar: string }, items: MCQ[], seconds: number) {
  return {
    section_id: sectionId,
    title,
    time_limit_seconds: seconds,
    items: items.map((q) => ({
      item_id: q.id,
      type: "mcq",
      prompt: { en: q.en, ar: q.ar },
      options: q.options.map((o, i) => ({ id: IDS[i], text: { en: o.en, ar: o.ar }, score: o.score })),
    })),
  };
}

// Open-ended items: free text, graded 0–3 by a recruiter (grading guide is
// interviewer-only). ~4 minutes each.
const OPEN_ITEM_SECONDS = 240;

function openItem(q: OpenItem) {
  return {
    item_id: q.id,
    type: "open",
    prompt: { en: q.en, ar: q.ar },
    options: [],
    max_score: 3,
    grading_guide: { en: q.guideEn, ar: q.guideAr },
  };
}

function judgmentSection(items: GradedItem[], open: OpenItem[] = []) {
  return {
    section_id: "role_judgment",
    title: { en: "Professional Judgment", ar: "الحكم المهني" },
    time_limit_seconds: 1080 + open.length * OPEN_ITEM_SECONDS,
    weight_group: "role_judgment",
    items: [...items.map((q) => ({
      item_id: q.id,
      type: "mcq",
      prompt: { en: q.en, ar: q.ar },
      options: q.options.map((o, i) => ({
        id: IDS[i],
        text: { en: o.en, ar: o.ar },
        score: o.score,
        rationale: { en: o.ren, ar: o.rar },
      })),
    })), ...open.map(openItem)],
  };
}

// ── CPS stage-sections (source AR + EN overlay, plus new authored scenarios) ──

interface SourceStage {
  stage: number;
  competency: string;
  type?: string;
  question?: string;
  options?: { text: string; score: number; rationale: string }[];
  generator?: {
    variables: Record<string, string>;
    question_template: string;
    options_template: { value: string; score: number; rationale: string }[];
  };
}
interface SourceScenario {
  scenario_id: string;
  title: string;
  intro: string;
  stages: SourceStage[];
}
interface SourceFile {
  tests: { test_id: string; role: string; scenarios: SourceScenario[] }[];
}

function slug(scenarioId: string) {
  return scenarioId.toLowerCase().replace(/-/g, "_");
}

function sourceCpsSections(source: SourceScenario[], overlays: SourceScenarioEn[]) {
  const sections: unknown[] = [];
  for (const scenario of source) {
    const ov = overlays.find((o) => o.scenario_id === scenario.scenario_id);
    if (!ov) throw new Error(`Missing EN overlay for ${scenario.scenario_id}`);
    scenario.stages.forEach((stage, i) => {
      const ovs = ov.stages[i];
      const base = {
        section_id: `${slug(scenario.scenario_id)}_st${stage.stage}`,
        title: { en: ovs.competencyKey, ar: ovs.competencyAr },
        time_limit_seconds: 120,
        weight_group: "role_specific",
        scenario_id: scenario.scenario_id,
        scenario_title: { en: ov.titleEn, ar: scenario.title },
        intro: { en: ov.introEn, ar: scenario.intro },
        competency: { en: stage.competency, ar: ovs.competencyAr },
        stage: stage.stage,
      };
      if (stage.type === "PARAMETERIZED_NUMERIC" && stage.generator) {
        sections.push({
          ...base,
          items: [
            {
              item_id: `${base.section_id}_q`,
              type: "parameterized_numeric",
              prompt: { en: "", ar: "" }, // resolved per candidate at session start
              options: [],
              generator: {
                variables: stage.generator.variables,
                question_template: { en: ovs.templateEn ?? "", ar: stage.generator.question_template },
                options_template: stage.generator.options_template.map((ot, j) => ({
                  value: ot.value,
                  score: ot.score,
                  rationale: { en: ovs.rationalesEn[j] ?? "", ar: ot.rationale },
                })),
                unit: ovs.unit ?? { en: "EGP", ar: "ج" },
              },
            },
          ],
        });
      } else {
        sections.push({
          ...base,
          items: [
            {
              item_id: `${base.section_id}_q`,
              type: "mcq",
              prompt: { en: ovs.questionEn, ar: stage.question ?? "" },
              options: (stage.options ?? []).map((o, j) => ({
                id: IDS[j],
                text: { en: ovs.optionsEn[j] ?? "", ar: o.text },
                score: o.score,
                rationale: { en: ovs.rationalesEn[j] ?? "", ar: o.rationale },
              })),
            },
          ],
        });
      }
    });
  }
  return sections;
}

function newCpsSections(scenarios: NewScenario[]) {
  const sections: unknown[] = [];
  for (const scenario of scenarios) {
    scenario.stages.forEach((stage, i) => {
      const sectionId = `${slug(scenario.scenario_id)}_st${i + 1}`;
      sections.push({
        section_id: sectionId,
        title: { en: stage.competency.en, ar: stage.competency.ar },
        time_limit_seconds: 120,
        weight_group: "role_specific",
        scenario_id: scenario.scenario_id,
        scenario_title: scenario.title,
        intro: scenario.intro,
        competency: stage.competency,
        stage: i + 1,
        items: [
          {
            item_id: `${sectionId}_q`,
            type: "mcq",
            prompt: stage.q,
            options: stage.options.map((o, j) => ({
              id: IDS[j],
              text: { en: o.en, ar: o.ar },
              score: o.score,
              rationale: { en: o.ren, ar: o.rar },
            })),
          },
        ],
      });
    });
  }
  return sections;
}

// ── Compose per role ──────────────────────────────────────────────────────────

function main() {
  const source = JSON.parse(
    readFileSync(path.join(ROOT, "content", "source", "makkook_cps_source.json"), "utf8"),
  ) as SourceFile;
  const adminSource = source.tests.find((t) => t.test_id === "ADMIN-HEAD-CPS-01")!.scenarios;
  const bdSource = source.tests.find((t) => t.test_id === "BD-CPS-01")!.scenarios;

  const generalTitles = {
    logic: { en: "Logical Reasoning", ar: "التفكير المنطقي" },
    communication: { en: "Communication", ar: "التواصل" },
  };

  const roles: Record<string, unknown> = {
    admin: {
      role_key: "admin",
      languages: ["en", "ar"],
      default_language: "en",
      sections: [
        bigFiveSection(),
        mcqSection("logic", generalTitles.logic, LOGIC.slice(0, 10), 600),
        mcqSection("communication", generalTitles.communication, COMMUNICATION.slice(0, 8), 480),
        ...sourceCpsSections(adminSource, ADMIN_EN_OVERLAY),
        ...newCpsSections(ADMIN_NEW),
      ],
    },
    business_development: {
      role_key: "business_development",
      languages: ["en", "ar"],
      default_language: "en",
      sections: [
        bigFiveSection(),
        mcqSection("logic", generalTitles.logic, LOGIC.slice(0, 10), 600),
        mcqSection("communication", generalTitles.communication, COMMUNICATION.slice(0, 8), 480),
        ...sourceCpsSections(bdSource, BD_EN_OVERLAY),
        ...newCpsSections(BD_NEW),
      ],
    },
  };

  const judgmentByRole: Record<string, GradedItem[] | [GradedItem[], OpenItem[]]> = {
    ai_engineer: AI_ENGINEER,
    tech_lead: TECH_LEAD,
    hr: HR,
    cto: CTO,
    software_engineer: [SOFTWARE_ENGINEER, SOFTWARE_ENGINEER_OPEN],
    presales_engineer: [PRESALES_ENGINEER, PRESALES_ENGINEER_OPEN],
    sales: [SALES, SALES_OPEN],
    marketing: [MARKETING, MARKETING_OPEN],
  };
  for (const [role, bank] of Object.entries(judgmentByRole)) {
    const [items, open] = bank.length === 2 && Array.isArray(bank[0]) ? (bank as [GradedItem[], OpenItem[]]) : [bank as GradedItem[], []];
    roles[role] = {
      role_key: role,
      languages: ["en", "ar"],
      default_language: "en",
      sections: [
        bigFiveSection(),
        mcqSection("logic", generalTitles.logic, LOGIC, 720),
        mcqSection("communication", generalTitles.communication, COMMUNICATION, 720),
        judgmentSection(items, open),
      ],
    };
  }

  mkdirSync(OUT, { recursive: true });
  for (const [role, doc] of Object.entries(roles)) {
    const file = path.join(OUT, `${role}.json`);
    writeFileSync(file, JSON.stringify(doc, null, 2) + "\n");
    const d = doc as { sections: { items: unknown[] }[] };
    const count = d.sections.reduce((a, s) => a + s.items.length, 0);
    console.log(`${role}.json — ${d.sections.length} sections, ${count} questions`);
  }
}

main();
