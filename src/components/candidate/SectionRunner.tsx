"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { submitSection } from "@/app/candidate/actions";
import type { PublicSection, PublicOption } from "@/lib/content";

// One section per screen (spec §4.4 "batch per screen"): fixed option order is
// shuffled per render (§4.5); a server-authoritative deadline drives the display
// countdown and an auto-submit; telemetry is captured for the recruiter.

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function SectionRunner({
  sessionId,
  sectionIndex,
  totalSections,
  section,
  deadlineMs,
}: {
  sessionId: string;
  sectionIndex: number;
  totalSections: number;
  section: PublicSection;
  deadlineMs: number;
}) {
  const router = useRouter();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  // null until mounted — avoids an SSR/client hydration mismatch on the clock.
  const [remaining, setRemaining] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const shownAt = useRef(0);
  const answeredAt = useRef<Record<string, number>>({});
  const telemetry = useRef({ tab_switch_count: 0, focus_loss_events: 0, paste_events: 0, answer_change_before_submit: 0 });
  const submittedRef = useRef(false);

  // Option order: original on the server / first render (so hydration matches),
  // then shuffled after mount (per render, §4.5) — no hydration mismatch.
  const [order, setOrder] = useState<Record<string, PublicOption[]>>(() =>
    Object.fromEntries(section.items.map((it) => [it.item_id, it.options])),
  );
  useEffect(() => {
    shownAt.current = Date.now();
    setOrder(Object.fromEntries(section.items.map((it) => [it.item_id, shuffle(it.options)])));
  }, [section]);

  const doSubmit = useCallback(async () => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    const payload = {
      sessionId,
      sectionIndex,
      answers: section.items
        .filter((it) => answers[it.item_id])
        .map((it) => ({
          itemId: it.item_id,
          optionId: answers[it.item_id],
          responseTimeMs: Math.max(0, (answeredAt.current[it.item_id] ?? Date.now()) - shownAt.current),
        })),
      telemetry: telemetry.current,
    };
    try {
      const res = await submitSection(payload);
      if (res.done) router.push("/candidate/done");
      else router.refresh(); // server advances currentSection; page remounts this component
    } catch {
      submittedRef.current = false;
      setSubmitting(false);
    }
  }, [answers, router, section.items, sectionIndex, sessionId]);

  // Countdown + auto-submit at 0 (deadline is server-authoritative, §4.4). Runs
  // only on the client, so the clock never causes a hydration mismatch.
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

  // Telemetry capture (spec §4.4).
  useEffect(() => {
    const onVis = () => { if (document.visibilityState === "hidden") telemetry.current.tab_switch_count++; };
    const onBlur = () => { telemetry.current.focus_loss_events++; };
    const onPaste = () => { telemetry.current.paste_events++; };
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

  const allAnswered = section.items.every((it) => answers[it.item_id]);
  const mm = remaining === null ? "--" : String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = remaining === null ? "--" : String(remaining % 60).padStart(2, "0");
  const low = remaining !== null && remaining <= 30;

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <div className="text-sm" style={{ color: "var(--muted)" }}>
            Section {sectionIndex + 1} of {totalSections}
          </div>
          <h1 className="text-xl font-semibold">{section.title}</h1>
        </div>
        <div className="rounded-lg border px-3 py-1.5 font-mono text-lg tabular-nums" style={{ borderColor: low ? "#D0342C" : "var(--border)", color: low ? "#D0342C" : "var(--fg)" }}>
          {mm}:{ss}
        </div>
      </div>

      <div className="space-y-4">
        {section.items.map((it, i) => (
          <div key={it.item_id} className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
            <p className="mb-3 font-medium">
              <span style={{ color: "var(--muted)" }}>{i + 1}. </span>
              {it.prompt}
            </p>
            <div className="grid gap-2">
              {order[it.item_id].map((o) => {
                const selected = answers[it.item_id] === o.id;
                return (
                  <button
                    key={o.id}
                    type="button"
                    onClick={() => choose(it.item_id, o.id)}
                    className="rounded-xl border px-4 py-3 text-left text-sm"
                    style={{
                      borderColor: selected ? "#DC5B2A" : "var(--border)",
                      background: selected ? "#DC5B2A" : "transparent",
                      color: selected ? "#fff" : "var(--fg)",
                    }}
                  >
                    {o.text}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm" style={{ color: "var(--muted)" }}>
          You can&apos;t return to this section once submitted.
        </span>
        <button
          onClick={() => void doSubmit()}
          disabled={submitting || !allAnswered}
          className="rounded-lg bg-brand px-6 py-2.5 font-medium text-white disabled:opacity-50"
        >
          {submitting ? "Submitting…" : sectionIndex + 1 === totalSections ? "Finish" : "Next section"}
        </button>
      </div>
    </div>
  );
}
