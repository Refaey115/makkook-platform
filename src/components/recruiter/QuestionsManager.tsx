"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { ContentOption, LText } from "@/lib/content";
import {
  moveQuestion,
  moveRoleSection,
  saveQuestion,
  saveSection,
  setQuestionEnabled,
  setQuestionInRole,
  updateRoleSection,
} from "@/app/recruiter/questionActions";

export interface QuestionView {
  id: string;
  itemKey: string;
  type: string;
  promptEn: string;
  promptAr: string;
  options: ContentOption[];
  gradingGuide: LText | null;
  maxScore: number | null;
  enabled: boolean;
  /** Shared section seen from a role: is it used by this role? (null otherwise) */
  inRole: boolean | null;
}

export interface SectionView {
  id: string;
  shared: boolean;
  titleEn: string;
  titleAr: string;
  scenarioTitle: string | null;
  timeLimitSec: number;
  roleTimeLimitSec: number | null;
  /** On/off for the viewed role (null in the shared-bank view). */
  linkEnabled: boolean | null;
  scored: boolean;
  usedBy: number;
  questions: QuestionView[];
}

type Result = { error: string } | { ok: true };

const inputCls = "w-full rounded-lg border px-3 py-2 text-sm";
const inputStyle = { borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" };
const TYPE_LABEL: Record<string, string> = {
  mcq: "Multiple choice",
  open: "Open-ended",
  likert: "Work style scale",
  parameterized_numeric: "Generated numbers",
};
const minutes = (sec: number) => Math.round((sec / 60) * 10) / 10;

export function QuestionsManager({
  roleKey,
  roleLabel,
  sections,
  weightGroups,
}: {
  roleKey: string | null;
  roleLabel: string;
  sections: SectionView[];
  weightGroups: string[];
}) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [addingSection, setAddingSection] = useState(false);

  const run = (fn: () => Promise<Result>, after?: () => void) =>
    start(async () => {
      setError("");
      const res = await fn();
      if ("error" in res) setError(res.error);
      else {
        after?.();
        router.refresh();
      }
    });

  const total = sections.reduce(
    (a, s) => a + (s.linkEnabled === false ? 0 : s.questions.filter((q) => q.enabled && q.inRole !== false).length),
    0,
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          {roleKey
            ? <>{roleLabel}: <strong>{total}</strong> questions in the test across {sections.filter((s) => s.linkEnabled !== false).length} sections.</>
            : <>Shared sections are used by every role. Edits here change them for all roles; each role can still leave out individual questions.</>}
        </p>
        {roleKey && (
          <button type="button" onClick={() => setAddingSection((v) => !v)} className="rounded-lg border px-4 py-2 text-sm font-medium" style={{ borderColor: "var(--border)" }}>
            {addingSection ? "Cancel" : "+ Add section"}
          </button>
        )}
      </div>
      {error && <p className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "#D0342C", color: "#D0342C" }}>{error}</p>}

      {addingSection && roleKey && (
        <SectionForm
          weightGroups={weightGroups}
          pending={pending}
          onCancel={() => setAddingSection(false)}
          onSave={(v) => run(() => saveSection({ roleKey, ...v }), () => setAddingSection(false))}
        />
      )}

      {sections.map((s, i) => (
        <SectionCard
          key={s.id}
          section={s}
          roleKey={roleKey}
          first={i === 0}
          last={i === sections.length - 1}
          pending={pending}
          run={run}
        />
      ))}
      {sections.length === 0 && <p className="text-sm" style={{ color: "var(--muted)" }}>No sections yet.</p>}
    </div>
  );
}

function SectionCard({
  section: s,
  roleKey,
  first,
  last,
  pending,
  run,
}: {
  section: SectionView;
  roleKey: string | null;
  first: boolean;
  last: boolean;
  pending: boolean;
  run: (fn: () => Promise<Result>, after?: () => void) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [adding, setAdding] = useState(false);
  const [editQ, setEditQ] = useState<string | null>(null);
  const inRoleView = roleKey !== null;
  // Shared sections are edited in the shared bank; a role can only toggle them,
  // override their time, and leave out questions.
  const canEditContent = !inRoleView || !s.shared;
  const effectiveSec = s.roleTimeLimitSec ?? s.timeLimitSec;
  const activeCount = s.questions.filter((q) => q.enabled && q.inRole !== false).length;
  const off = s.linkEnabled === false;

  return (
    <details className="rounded-2xl border" style={{ borderColor: "var(--border)", background: "var(--card)", opacity: off ? 0.6 : 1 }}>
      <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-3 px-5 py-4">
        <span>
          <span className="font-semibold">{s.scenarioTitle ? `${s.scenarioTitle} — ${s.titleEn}` : s.titleEn}</span>
          {s.shared && <Badge>Shared · used by {s.usedBy} role{s.usedBy === 1 ? "" : "s"}</Badge>}
          {!s.scored && <Badge>Not scored</Badge>}
          {off && <Badge>Off for this role</Badge>}
        </span>
        <span className="text-sm" style={{ color: "var(--muted)" }}>
          {activeCount}/{s.questions.length} questions · {minutes(effectiveSec)} min
        </span>
      </summary>

      <div className="space-y-4 border-t px-5 py-4" style={{ borderColor: "var(--border)" }}>
        {/* Section controls */}
        <div className="flex flex-wrap items-center gap-4 text-sm">
          {inRoleView && (
            <>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={!off}
                  disabled={pending}
                  onChange={(e) => run(() => updateRoleSection({ roleKey: roleKey!, sectionId: s.id, enabled: e.target.checked }))}
                />
                Include this section in the test
              </label>
              <span>
                <button type="button" disabled={pending || first} onClick={() => run(() => moveRoleSection(roleKey!, s.id, "up"))} className="px-1 disabled:opacity-30" aria-label="Move section up">↑</button>
                <button type="button" disabled={pending || last} onClick={() => run(() => moveRoleSection(roleKey!, s.id, "down"))} className="px-1 disabled:opacity-30" aria-label="Move section down">↓</button>
              </span>
              {s.shared && (
                <TimeOverride
                  base={s.timeLimitSec}
                  override={s.roleTimeLimitSec}
                  pending={pending}
                  onSave={(m) => run(() => updateRoleSection({ roleKey: roleKey!, sectionId: s.id, timeLimitMin: m }))}
                />
              )}
            </>
          )}
          {canEditContent && (
            <button type="button" onClick={() => setEditing((v) => !v)} className="hover:underline" style={{ color: "var(--muted)" }}>
              {editing ? "Cancel" : "Edit title / time limit"}
            </button>
          )}
          {inRoleView && s.shared && (
            <Link href="/recruiter/admin/questions?role=shared" className="text-brand hover:underline">Edit wording in the shared bank →</Link>
          )}
        </div>

        {editing && (
          <SectionForm
            initial={{ titleEn: s.titleEn, titleAr: s.titleAr, timeLimitMin: minutes(s.timeLimitSec) }}
            pending={pending}
            onCancel={() => setEditing(false)}
            onSave={(v) => run(() => saveSection({ id: s.id, ...v }), () => setEditing(false))}
          />
        )}

        {/* Questions */}
        <ol className="space-y-2">
          {s.questions.map((q, qi) => (
            <li key={q.id} className="rounded-xl border px-4 py-3 text-sm" style={{ borderColor: "var(--border)", opacity: q.enabled && q.inRole !== false ? 1 : 0.55 }}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <span style={{ color: "var(--muted)" }}>{qi + 1}. </span>
                  <span dir="auto">{q.promptEn || <em style={{ color: "var(--muted)" }}>(numbers generated per candidate)</em>}</span>
                  <div className="mt-1 flex flex-wrap gap-2 text-xs" style={{ color: "var(--muted)" }}>
                    <span>{TYPE_LABEL[q.type] ?? q.type}</span>
                    {q.type === "mcq" && <span>· {q.options.length} answers · best scores {Math.max(...q.options.map((o) => o.score))}</span>}
                    {q.type === "open" && <span>· graded 0–{q.maxScore ?? 3} by a recruiter</span>}
                    {!q.enabled && <span>· disabled for all roles</span>}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {q.inRole !== null ? (
                    <label className="inline-flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        checked={q.inRole}
                        disabled={pending || !q.enabled}
                        onChange={(e) => run(() => setQuestionInRole(roleKey!, s.id, q.itemKey, e.target.checked))}
                      />
                      Use in this role
                    </label>
                  ) : (
                    <label className="inline-flex items-center gap-1.5">
                      <input type="checkbox" checked={q.enabled} disabled={pending} onChange={(e) => run(() => setQuestionEnabled(q.id, e.target.checked))} />
                      Enabled
                    </label>
                  )}
                  {canEditContent && (
                    <>
                      <button type="button" disabled={pending || qi === 0} onClick={() => run(() => moveQuestion(q.id, "up"))} className="px-1 disabled:opacity-30" aria-label="Move question up">↑</button>
                      <button type="button" disabled={pending || qi === s.questions.length - 1} onClick={() => run(() => moveQuestion(q.id, "down"))} className="px-1 disabled:opacity-30" aria-label="Move question down">↓</button>
                      {q.type !== "parameterized_numeric" && (
                        <button type="button" onClick={() => setEditQ(editQ === q.id ? null : q.id)} className="font-medium text-brand hover:underline">
                          {editQ === q.id ? "Close" : "Edit"}
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
              {editQ === q.id && (
                <QuestionForm
                  question={q}
                  pending={pending}
                  onCancel={() => setEditQ(null)}
                  onSave={(input) => run(() => saveQuestion({ id: q.id, sectionId: s.id, input }), () => setEditQ(null))}
                />
              )}
            </li>
          ))}
        </ol>

        {canEditContent && s.scored && (
          adding ? (
            <QuestionForm
              pending={pending}
              onCancel={() => setAdding(false)}
              onSave={(input) => run(() => saveQuestion({ sectionId: s.id, input }), () => setAdding(false))}
            />
          ) : (
            <button type="button" onClick={() => setAdding(true)} className="rounded-lg border px-4 py-2 text-sm font-medium" style={{ borderColor: "var(--border)" }}>
              + Add question
            </button>
          )
        )}
      </div>
    </details>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="ml-2 rounded-full px-2 py-0.5 text-xs" style={{ background: "var(--border)", color: "var(--fg)" }}>
      {children}
    </span>
  );
}

function TimeOverride({ base, override, pending, onSave }: { base: number; override: number | null; pending: boolean; onSave: (m: number | null) => void }) {
  const [val, setVal] = useState(override != null ? String(minutes(override)) : "");
  return (
    <span className="inline-flex items-center gap-2">
      Time for this role
      <input value={val} onChange={(e) => setVal(e.target.value)} placeholder={`${minutes(base)} (default)`} className="w-28 rounded-lg border px-2 py-1 text-sm" style={inputStyle} inputMode="decimal" />
      min
      <button type="button" disabled={pending} onClick={() => onSave(val.trim() ? Number(val) : null)} className="text-brand hover:underline">Save</button>
    </span>
  );
}

function SectionForm({
  initial,
  weightGroups,
  pending,
  onSave,
  onCancel,
}: {
  initial?: { titleEn: string; titleAr: string; timeLimitMin: number };
  weightGroups?: string[];
  pending: boolean;
  onSave: (v: { titleEn: string; titleAr: string; timeLimitMin: number; weightGroup?: string }) => void;
  onCancel: () => void;
}) {
  const [titleEn, setTitleEn] = useState(initial?.titleEn ?? "");
  const [titleAr, setTitleAr] = useState(initial?.titleAr ?? "");
  const [time, setTime] = useState(String(initial?.timeLimitMin ?? 10));
  const [group, setGroup] = useState(weightGroups?.[0] ?? "role_judgment");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ titleEn, titleAr, timeLimitMin: Number(time), ...(weightGroups ? { weightGroup: group } : {}) });
      }}
      className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2"
      style={{ borderColor: "var(--border)" }}
    >
      <label className="text-sm">Title (English)<input value={titleEn} onChange={(e) => setTitleEn(e.target.value)} required className={`mt-1 ${inputCls}`} style={inputStyle} /></label>
      <label className="text-sm">Title (Arabic)<input value={titleAr} onChange={(e) => setTitleAr(e.target.value)} dir="rtl" className={`mt-1 ${inputCls}`} style={inputStyle} /></label>
      <label className="text-sm">Time limit (minutes)<input value={time} onChange={(e) => setTime(e.target.value)} inputMode="decimal" required className={`mt-1 ${inputCls}`} style={inputStyle} /></label>
      {weightGroups && weightGroups.length > 1 && (
        <label className="text-sm">Counts towards
          <select value={group} onChange={(e) => setGroup(e.target.value)} className={`mt-1 ${inputCls}`} style={inputStyle}>
            {weightGroups.map((g) => <option key={g} value={g}>{g === "role_specific" ? "Role-specific judgment" : g === "role_judgment" ? "Professional judgment" : g}</option>)}
          </select>
        </label>
      )}
      <div className="flex items-center gap-3 sm:col-span-2">
        <button type="submit" disabled={pending} className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white disabled:opacity-50">Save section</button>
        <button type="button" onClick={onCancel} className="text-sm hover:underline" style={{ color: "var(--muted)" }}>Cancel</button>
      </div>
    </form>
  );
}

interface OptionDraft {
  textEn: string;
  textAr: string;
  score: string;
  rationaleEn: string;
  rationaleAr: string;
}

function QuestionForm({
  question,
  pending,
  onSave,
  onCancel,
}: {
  question?: QuestionView;
  pending: boolean;
  onSave: (input: unknown) => void;
  onCancel: () => void;
}) {
  const [type, setType] = useState(question?.type ?? "mcq");
  const [promptEn, setPromptEn] = useState(question?.promptEn ?? "");
  const [promptAr, setPromptAr] = useState(question?.promptAr ?? "");
  const [options, setOptions] = useState<OptionDraft[]>(
    question?.type === "mcq"
      ? question.options.map((o) => ({ textEn: o.text.en, textAr: o.text.ar, score: String(o.score), rationaleEn: o.rationale?.en ?? "", rationaleAr: o.rationale?.ar ?? "" }))
      : [
          { textEn: "", textAr: "", score: "3", rationaleEn: "", rationaleAr: "" },
          { textEn: "", textAr: "", score: "0", rationaleEn: "", rationaleAr: "" },
        ],
  );
  const [guideEn, setGuideEn] = useState(question?.gradingGuide?.en ?? "");
  const [guideAr, setGuideAr] = useState(question?.gradingGuide?.ar ?? "");
  const [maxScore, setMaxScore] = useState(String(question?.maxScore ?? 3));
  const isNew = !question;

  const setOpt = (i: number, patch: Partial<OptionDraft>) => setOptions((os) => os.map((o, j) => (j === i ? { ...o, ...patch } : o)));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (type === "mcq") onSave({ type, promptEn, promptAr, options: options.map((o) => ({ ...o, score: Number(o.score) })) });
        else if (type === "open") onSave({ type, promptEn, promptAr, guideEn, guideAr, maxScore: Number(maxScore) });
        else onSave({ type, promptEn, promptAr });
      }}
      className="mt-3 space-y-3 rounded-xl border p-4"
      style={{ borderColor: "var(--border)", background: "var(--bg)" }}
    >
      {isNew && (
        <div className="flex gap-4 text-sm">
          {(["mcq", "open"] as const).map((t) => (
            <label key={t} className="inline-flex items-center gap-2">
              <input type="radio" name="qtype" checked={type === t} onChange={() => setType(t)} />
              {t === "mcq" ? "Multiple choice (auto-scored)" : "Open-ended (written answer, graded by a recruiter)"}
            </label>
          ))}
        </div>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="text-sm">Question (English)
          <textarea value={promptEn} onChange={(e) => setPromptEn(e.target.value)} required rows={3} className={`mt-1 ${inputCls}`} style={inputStyle} />
        </label>
        <label className="text-sm">Question (Arabic)
          <textarea value={promptAr} onChange={(e) => setPromptAr(e.target.value)} dir="rtl" rows={3} className={`mt-1 ${inputCls}`} style={inputStyle} />
        </label>
      </div>

      {type === "mcq" && (
        <div className="space-y-3">
          <p className="text-xs" style={{ color: "var(--muted)" }}>
            Each answer gets a score (e.g. 3 = best, 0 = worst; partial credit allowed). Candidates never see scores or the
            interviewer note. Answer order is shuffled for each candidate.
          </p>
          {options.map((o, i) => (
            <div key={i} className="grid gap-2 rounded-lg border p-3 sm:grid-cols-[1fr_1fr_5rem]" style={{ borderColor: "var(--border)" }}>
              <input value={o.textEn} onChange={(e) => setOpt(i, { textEn: e.target.value })} placeholder={`Answer ${String.fromCharCode(65 + i)} (English)`} required className={inputCls} style={inputStyle} />
              <input value={o.textAr} onChange={(e) => setOpt(i, { textAr: e.target.value })} placeholder="Arabic" dir="rtl" className={inputCls} style={inputStyle} />
              <input value={o.score} onChange={(e) => setOpt(i, { score: e.target.value })} aria-label="Score" inputMode="numeric" required className={inputCls} style={inputStyle} title="Score" />
              <input value={o.rationaleEn} onChange={(e) => setOpt(i, { rationaleEn: e.target.value })} placeholder="Why this score — interviewer only (English)" className={inputCls} style={inputStyle} />
              <input value={o.rationaleAr} onChange={(e) => setOpt(i, { rationaleAr: e.target.value })} placeholder="Arabic" dir="rtl" className={inputCls} style={inputStyle} />
              <button type="button" disabled={options.length <= 2} onClick={() => setOptions((os) => os.filter((_, j) => j !== i))} className="text-sm hover:underline disabled:opacity-30" style={{ color: "#D0342C" }}>
                Remove
              </button>
            </div>
          ))}
          {options.length < 6 && (
            <button type="button" onClick={() => setOptions((os) => [...os, { textEn: "", textAr: "", score: "0", rationaleEn: "", rationaleAr: "" }])} className="text-sm font-medium text-brand hover:underline">
              + Add answer
            </button>
          )}
        </div>
      )}

      {type === "open" && (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">Grading guide for recruiters (English)
            <textarea value={guideEn} onChange={(e) => setGuideEn(e.target.value)} rows={3} placeholder="What does a strong answer include?" className={`mt-1 ${inputCls}`} style={inputStyle} />
          </label>
          <label className="text-sm">Grading guide (Arabic)
            <textarea value={guideAr} onChange={(e) => setGuideAr(e.target.value)} dir="rtl" rows={3} className={`mt-1 ${inputCls}`} style={inputStyle} />
          </label>
          <label className="text-sm">Highest grade
            <input value={maxScore} onChange={(e) => setMaxScore(e.target.value)} inputMode="numeric" className={`mt-1 ${inputCls}`} style={inputStyle} />
          </label>
        </div>
      )}

      {type === "likert" && (
        <p className="text-xs" style={{ color: "var(--muted)" }}>Work-style questions share one fixed answer scale — only the wording can be changed.</p>
      )}

      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending} className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white disabled:opacity-50">
          {isNew ? "Add question" : "Save changes"}
        </button>
        <button type="button" onClick={onCancel} className="text-sm hover:underline" style={{ color: "var(--muted)" }}>Cancel</button>
      </div>
    </form>
  );
}
