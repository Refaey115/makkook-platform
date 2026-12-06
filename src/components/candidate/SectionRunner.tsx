"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { submitSection } from "@/app/candidate/actions";
import type { PublicSection, PublicOption, LText } from "@/lib/content";

// One section per screen (§4.4): scenario intro (if any) stays visible, options
// shuffle per render (§4.5), a server-authoritative deadline drives the display
// countdown (red at 20s, CPS spec §2) and auto-submit, telemetry is captured,
// and copy/select is deterred on prompts/options.

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const PAGE_SIZE = 5; // questions shown per page within a section

export function SectionRunner({
  sessionId,
  sectionIndex,
  totalSections,
  section,
  deadlineMs,
  defaultLanguage,
}: {
  sessionId: string;
  sectionIndex: number;
  totalSections: number;
  section: PublicSection;
  deadlineMs: number;
  defaultLanguage: string;
}) {
  const router = useRouter();
  const [lang, setLang] = useState<"en" | "ar">(defaultLanguage === "ar" ? "ar" : "en");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [page, setPage] = useState(0);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const shownAt = useRef(0);
  const answeredAt = useRef<Record<string, number>>({});
  const telemetry = useRef({ tab_switch_count: 0, focus_loss_events: 0, paste_events: 0, answer_change_before_submit: 0 });
  const submittedRef = useRef(false);

  const t = useCallback((lt: LText | undefined) => (lt ? (lang === "ar" ? lt.ar || lt.en : lt.en) : ""), [lang]);
  const rtl = lang === "ar";

  // Remember the language across sections of this session.
  useEffect(() => {
    const stored = window.sessionStorage.getItem("mk-lang");
    if (stored === "ar" || stored === "en") setLang(stored);
  }, []);
  const switchLang = (l: "en" | "ar") => {
    setLang(l);
    window.sessionStorage.setItem("mk-lang", l);
  };

  // Option order: original on first render (hydration-safe), shuffled after mount.
  const [order, setOrder] = useState<Record<string, PublicOption[]>>(() =>
    Object.fromEntries(section.items.map((it) => [it.item_id, it.options])),
  );
  useEffect(() => {
    shownAt.current = Date.now();
    // Likert items (Big Five) share one fixed scale (Very inaccurate → Very
    // accurate) reused across every item — keep that order; shuffle the rest.
    setOrder(
      Object.fromEntries(
        section.items.map((it) => [it.item_id, it.type === "likert" ? it.options : shuffle(it.options)]),
      ),
    );
  }, [section]);

  const doSubmit = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    const payload = {
      sessionId,
      sectionIndex,
      answers: section.items
        .filter((it) => answers[it.item_id]?.trim())
        .map((it) => ({
          itemId: it.item_id,
          optionId: it.type === "open" ? "" : answers[it.item_id],
          text: it.type === "open" ? answers[it.item_id] : undefined,
          responseTimeMs: Math.max(0, (answeredAt.current[it.item_id] ?? Date.now()) - shownAt.current),
        })),
      telemetry: { ...telemetry.current, language: lang },
    };
    try {
      const res = await submitSection(payload);
      if (res.done) router.push("/candidate/done");
      else router.refresh(); // server advances currentSection; page remounts this component
    } catch {
      submittedRef.current = false;
      setSubmitting(false);
    }
  }, [answers, lang, router, section.items, sectionIndex, sessionId]);

  // Countdown + auto-submit at 0 (deadline is server-authoritative, §4.4).
  useEffect(() => {
    const tick = () => {
      const r = Math.max(0, Math.round((deadlineMs - Date.now()) / 1000));
      setRemaining(r);
      if (r <= 0) void doSubmit();
    };
    tick();
    const id = setInterval(tick, 500);
    return () => clearInterval(id);
  }, [deadlineMs, doSubmit]);

  // Telemetry capture (§4.4).
  useEffect(() => {
    const onVis = () => {
      if (document.visibilityState === "hidden") telemetry.current.tab_switch_count++;
    };
    const onBlur = () => {
      telemetry.current.focus_loss_events++;
    };
    const onPaste = () => {
      telemetry.current.paste_events++;
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("blur", onBlur);
    window.addEventListener("paste", onPaste);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("blur", onBlur);
      window.removeEventListener("paste", onPaste);
    };
  }, []);

  function choose(itemId: string, optionId: string) {
    setAnswers((a) => {
      if (a[itemId] && a[itemId] !== optionId) telemetry.current.answer_change_before_submit++;
      return { ...a, [itemId]: optionId };
    });
    answeredAt.current[itemId] = Date.now();
  }

  /** Open-ended: free text (timed from the last keystroke). */
  function write(itemId: string, text: string) {
    setAnswers((a) => ({ ...a, [itemId]: text }));
    answeredAt.current[itemId] = Date.now();
  }

  const isAnswered = (itemId: string) => !!answers[itemId]?.trim();
  const allAnswered = section.items.every((it) => isAnswered(it.item_id));
  const pageCount = Math.max(1, Math.ceil(section.items.length / PAGE_SIZE));
  const pageStart = page * PAGE_SIZE;
  const pageItems = section.items.slice(pageStart, pageStart + PAGE_SIZE);
  const pageAnswered = pageItems.every((it) => isAnswered(it.item_id));
  const isLastPage = page >= pageCount - 1;
  const mm = remaining === null ? "--" : String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = remaining === null ? "--" : String(remaining % 60).padStart(2, "0");
  const low = remaining !== null && remaining <= 20; // red at 20s (CPS spec §2)
  const preventCopy = (e: React.ClipboardEvent) => e.preventDefault();

  return (
    <div dir={rtl ? "rtl" : "ltr"} className="mk-enter">
      <div className="mb-6 flex items-center justify-between gap-3">
        <div>
          <div className="text-sm" style={{ color: "var(--muted)" }}>
            {rtl ? `قسم ${sectionIndex + 1} من ${totalSections}` : `Section ${sectionIndex + 1} of ${totalSections}`}
            {section.competency ? <> · {t(section.competency)}</> : null}
          </div>
          <h1 className="text-xl font-semibold">{t(section.scenario_title) || t(section.title)}</h1>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex overflow-hidden rounded-lg border text-xs" style={{ borderColor: "var(--border)" }}>
            {(["en", "ar"] as const).map((l) => (
              <button
                key={l}
                onClick={() => switchLang(l)}
                className="px-2.5 py-1.5 font-medium"
                style={lang === l ? { background: "#DC5B2A", color: "#fff" } : { color: "var(--muted)" }}
              >
                {l === "en" ? "EN" : "ع"}
              </button>
            ))}
          </div>
          <div
            className="rounded-lg border px-3 py-1.5 font-mono text-lg tabular-nums"
            dir="ltr"
            style={{ borderColor: low ? "#D0342C" : "var(--border)", color: low ? "#D0342C" : "var(--fg)" }}
          >
            {mm}:{ss}
          </div>
        </div>
      </div>

      {section.intro && (
        <div
          className="mb-4 select-none rounded-2xl border-2 p-4 text-sm leading-relaxed"
          style={{ borderColor: "#F4BCA1", background: "#FDF3EE" }}
          onCopy={preventCopy}
        >
          <div className="mb-1 text-xs font-bold uppercase tracking-wide" style={{ color: "#B8481F" }}>
            {rtl ? "السيناريو" : "Scenario"}
          </div>
          {t(section.intro)}
        </div>
      )}

      <div className="space-y-4">
        {pageItems.map((it, i) => (
          <div
            key={it.item_id}
            className="select-none rounded-2xl border p-5"
            style={{ borderColor: "var(--border)", background: "var(--card)" }}
            onCopy={preventCopy}
          >
            <p className="mb-3 font-medium">
              {section.items.length > 1 && <span style={{ color: "var(--muted)" }}>{pageStart + i + 1}. </span>}
              {t(it.prompt)}
            </p>
            {it.type === "open" ? (
              <textarea
                value={answers[it.item_id] ?? ""}
                onChange={(e) => write(it.item_id, e.target.value)}
                maxLength={5000}
                rows={6}
                dir="auto"
                placeholder={rtl ? "اكتب إجابتك هنا…" : "Type your answer here…"}
                className="w-full select-text rounded-xl border px-4 py-3 text-sm"
                style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" }}
              />
            ) : (
            <div className="grid gap-2">
              {(order[it.item_id] ?? it.options).map((o) => {
                const selected = answers[it.item_id] === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => choose(it.item_id, o.id)}
                    className={`rounded-xl border px-4 py-3 text-sm ${rtl ? "text-right" : "text-left"}`}
                    style={{
                      borderColor: selected ? "#DC5B2A" : "var(--border)",
                      background: selected ? "#DC5B2A" : "transparent",
                      color: selected ? "#fff" : "var(--fg)",
                    }}
                  >
                    {t(o.text)}
                  </button>
                );
              })}
            </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-3">
        <span className="text-sm" style={{ color: "var(--muted)" }}>
          {rtl ? "لا يمكنك الرجوع لهذا القسم بعد الإرسال." : "You can't return to this section once submitted."}
        </span>
        <div className="flex items-center gap-2">
          {pageCount > 1 && (
            <span className="text-sm tabular-nums" style={{ color: "var(--muted)" }}>
              {rtl ? `صفحة ${page + 1} / ${pageCount}` : `Page ${page + 1} / ${pageCount}`}
            </span>
          )}
          {page > 0 && (
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="rounded-lg border px-5 py-2.5 font-medium"
              style={{ borderColor: "var(--border)" }}
            >
              {rtl ? "السابق" : "Previous"}
            </button>
          )}
          {isLastPage ? (
            <button
              onClick={() => void doSubmit()}
              disabled={submitting || !allAnswered}
              className="rounded-lg bg-brand px-6 py-2.5 font-medium text-white disabled:opacity-50"
            >
              {submitting
                ? rtl ? "جارٍ الإرسال…" : "Submitting…"
                : sectionIndex + 1 === totalSections
                  ? rtl ? "إنهاء" : "Finish"
                  : rtl ? "القسم التالي" : "Next section"}
            </button>
          ) : (
            <button
              onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
              disabled={!pageAnswered}
              className="rounded-lg bg-brand px-6 py-2.5 font-medium text-white disabled:opacity-50"
            >
              {rtl ? "التالي" : "Next"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
