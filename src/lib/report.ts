import { prisma } from "@/lib/db";
import { getSessionAssessment } from "@/app/candidate/actions";
import { loadScoringConfig } from "@/lib/config";
import { bandFor, type Band } from "@/lib/scoring/bands";
import { groupLabel } from "@/lib/scoring/score";
import { buildRecommendation } from "@/lib/scoring/recommendation";
import { itemMaxScore } from "@/lib/content";

// Assembles the full interviewer report (CPS spec §6.1): score cards, competency
// radar, integrity flags, Big Five profile, stage-by-stage review with rationale,
// and the per-stage timeline.

export interface ItemReview {
  itemId: string;
  sectionId: string;
  sectionTitle: string;
  scenario?: string;
  competency?: string;
  stage?: number;
  prompt: string;
  promptAr?: string;
  chosenText: string;
  bestText?: string;
  rationale?: string;
  score: number;
  maxScore: number;
  timeMs: number;
  limitSec: number;
  isCps: boolean;
}

export interface IntegrityFlag {
  type: "timeout" | "paste" | "tab_switches" | "fast_top_pick";
  label: string;
  detail: string;
}

export interface RadarAxis {
  label: string;
  value: number; // 0..1
  raw: string; // display, e.g. "7/9" or "83%"
}

export async function loadReport(candidateId: string) {
  const candidate = await prisma.candidate.findUnique({ where: { id: candidateId } });
  if (!candidate) return null;
  const report = await prisma.report.findFirst({ where: { candidateId }, orderBy: { generatedAt: "desc" } });
  if (!report) return null;

  // Independent lookups run in parallel (perf).
  const [session, notes, roleRow] = await Promise.all([
    prisma.session.findUnique({ where: { id: report.sessionId }, include: { responses: true, candidate: true } }),
    prisma.interviewerNote.findMany({ where: { candidateId }, orderBy: { createdAt: "desc" } }),
    prisma.role.findUnique({ where: { key: candidate.roleKey } }),
  ]);
  if (!session) return null;
  const assessment = await getSessionAssessment(session);
  const { config } = loadScoringConfig();

  const respByItem = new Map(session.responses.map((r) => [r.itemId, r]));
  const tel = (session.telemetry as {
    language?: string;
    sections?: {
      index: number;
      section_id?: string;
      timeMs?: number;
      timeout?: boolean;
      tab_switch_count?: number;
      paste_events?: number;
      focus_loss_events?: number;
      answer_change_before_submit?: number;
    }[];
  }) ?? {};
  const stageTel = new Map((tel.sections ?? []).map((s) => [s.section_id ?? String(s.index), s]));

  // ── Item review + CPS stage rows ────────────────────────────────────────────
  const items: ItemReview[] = [];
  for (const section of assessment.sections) {
    const isCps = section.weight_group === "role_specific";
    for (const item of section.items) {
      if (section.scored === false) continue; // big_five handled separately
      const r = respByItem.get(item.item_id);
      const chosen = item.options.find((o) => o.id === r?.chosenOption);
      const best = item.options.reduce((a, b) => (b.score > a.score ? b : a), item.options[0]);
      items.push({
        itemId: item.item_id,
        sectionId: section.section_id,
        sectionTitle: section.title.en,
        scenario: section.scenario_title?.en,
        competency: section.competency?.en,
        stage: section.stage,
        prompt: item.prompt.en,
        promptAr: item.prompt.ar,
        chosenText: chosen?.text.en ?? (r ? r.chosenOption : "— no answer —"),
        bestText: best && best.id !== chosen?.id ? best.text.en : undefined,
        rationale: chosen?.rationale?.en ?? (r ? undefined : "Unanswered (timeout)"),
        score: r?.rawScore ?? 0,
        maxScore: itemMaxScore(item),
        timeMs: r?.responseTimeMs ?? stageTel.get(section.section_id)?.timeMs ?? 0,
        limitSec: section.time_limit_seconds,
        isCps,
      });
    }
  }
  const cpsItems = items.filter((i) => i.isCps);

  // ── Score cards ─────────────────────────────────────────────────────────────
  const roleEarned = cpsItems.length
    ? { got: cpsItems.reduce((a, i) => a + i.score, 0), max: cpsItems.reduce((a, i) => a + i.maxScore, 0) }
    : null;
  const answered = items.filter((i) => respByItem.has(i.itemId));
  const avgTimeMs = answered.length ? Math.round(answered.reduce((a, i) => a + i.timeMs, 0) / answered.length) : 0;
  const totalTimeMs = session.submittedAt && session.startedAt ? session.submittedAt.getTime() - session.startedAt.getTime() : 0;

  // ── Radar ───────────────────────────────────────────────────────────────────
  let radar: RadarAxis[];
  if (cpsItems.length) {
    const byComp = new Map<string, { got: number; max: number }>();
    for (const i of cpsItems) {
      const key = i.competency ?? i.sectionTitle;
      const g = byComp.get(key) ?? { got: 0, max: 0 };
      g.got += i.score;
      g.max += i.maxScore;
      byComp.set(key, g);
    }
    radar = [...byComp.entries()].map(([label, g]) => ({
      label,
      value: g.max ? g.got / g.max : 0,
      raw: `${g.got}/${g.max}`,
    }));
  } else {
    const scores = report.sectionScores as Record<string, number>;
    radar = Object.entries(scores).map(([group, pct]) => ({
      label: groupLabel(group, assessment),
      value: pct / 100,
      raw: `${pct}%`,
    }));
  }

  // ── Integrity flags (CPS spec §4) ───────────────────────────────────────────
  const flags: IntegrityFlag[] = [];
  const stages = tel.sections ?? [];
  const timeouts = stages.filter((s) => s.timeout);
  if (timeouts.length)
    flags.push({ type: "timeout", label: `Timeout ×${timeouts.length}`, detail: `Sections not completed in time: ${timeouts.map((s) => s.section_id ?? s.index).join(", ")}` });
  const pastes = stages.reduce((a, s) => a + (s.paste_events ?? 0), 0);
  if (pastes > 0) flags.push({ type: "paste", label: `Paste events ×${pastes}`, detail: "Clipboard paste detected during the assessment." });
  const tabStages = stages.filter((s) => (s.tab_switch_count ?? 0) > 2);
  if (tabStages.length)
    flags.push({ type: "tab_switches", label: `Tab switching ×${tabStages.length}`, detail: `More than 2 tab switches in: ${tabStages.map((s) => s.section_id ?? s.index).join(", ")}` });
  const fastTop = cpsItems.filter((i) => i.timeMs > 0 && i.timeMs < 8000 && i.score === i.maxScore && i.maxScore >= 3);
  if (fastTop.length)
    flags.push({ type: "fast_top_pick", label: `Fast top-score picks ×${fastTop.length}`, detail: `Top-scoring option chosen in under 8s: ${fastTop.map((i) => i.sectionId).join(", ")}` });

  // ── Big Five profile (not part of the composite) ────────────────────────────
  const b5Section = assessment.sections.find((s) => s.section_id === "big_five");
  let bigFive: { domain: string; label: string; pct: number }[] = [];
  if (b5Section) {
    const domains: Record<string, { sum: number; n: number }> = {};
    for (const item of b5Section.items) {
      const r = respByItem.get(item.item_id);
      if (!r || !item.domain) continue;
      (domains[item.domain] ??= { sum: 0, n: 0 });
      domains[item.domain].sum += r.rawScore; // keyed 1..5
      domains[item.domain].n += 1;
    }
    const label: Record<string, string> = { O: "Openness", C: "Conscientiousness", E: "Extraversion", A: "Agreeableness", N: "Emotional reactivity" };
    bigFive = Object.entries(domains).map(([d, g]) => ({
      domain: d,
      label: label[d] ?? d,
      pct: g.n ? Math.round(((g.sum / g.n - 1) / 4) * 100) : 0,
    }));
  }

  // ── Section bars (scored groups) ───────────────────────────────────────────
  const sectionScores = report.sectionScores as Record<string, number>;
  const sections = Object.entries(sectionScores).map(([group, score]) => ({
    sectionId: group,
    title: groupLabel(group, assessment),
    score,
    band: bandFor(score, config.bands),
  }));

  // Per-stage timeline (CPS) for the sparkline.
  const timeline = cpsItems.map((i) => ({ sectionId: i.sectionId, timeMs: i.timeMs, limitMs: i.limitSec * 1000, timedOut: !!stageTel.get(i.sectionId)?.timeout }));

  // ── System recommendation (auto, from the answers) ─────────────────────────
  const recommendation = buildRecommendation({
    firstName: candidate.fullName.trim().split(/\s+/)[0] || candidate.fullName,
    roleLabel: roleRow?.label ?? candidate.roleKey,
    composite: report.composite,
    band: report.compositeBand as Band,
    sections,
    radar,
    flags,
    bigFive,
    avgTimeMs,
    timedOutStages: timeline.filter((t) => t.timedOut).length,
    strengthsEntries: report.strengths as { title: string; score: number; text: string }[],
    devEntries: report.developmentAreas as { title: string; score: number; text: string }[],
  });

  return {
    candidate,
    profile: (candidate.profile ?? null) as Record<string, string | number> | null,
    recommendation,
    roleLabel: roleRow?.label ?? candidate.roleKey,
    report,
    notes,
    items,
    cpsItems,
    sections,
    radar,
    flags,
    bigFive,
    roleEarned,
    avgTimeMs,
    totalTimeMs,
    timeline,
    language: tel.language ?? "en",
    submittedAt: session.submittedAt ?? null,
  };
}

export type LoadedReport = NonNullable<Awaited<ReturnType<typeof loadReport>>>;
