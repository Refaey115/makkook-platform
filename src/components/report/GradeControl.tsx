"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { gradeOpenAnswer } from "@/app/recruiter/actions";

/** 0..max grade buttons for an open-ended answer; re-scores the report. */
export function GradeControl({ sessionId, itemId, max, current }: { sessionId: string; itemId: string; max: number; current: number | null }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  return (
    <div className="mt-2 flex flex-wrap items-center gap-2">
      <span className="text-xs font-medium" style={{ color: "var(--muted)" }}>{current == null ? "Grade this answer:" : "Grade:"}</span>
      {Array.from({ length: max + 1 }, (_, n) => (
        <button
          key={n}
          type="button"
          disabled={pending}
          aria-pressed={current === n}
          onClick={() =>
            start(async () => {
              setError("");
              const res = await gradeOpenAnswer({ sessionId, itemId, score: n });
              if (res?.error) setError(res.error);
              else router.refresh();
            })
          }
          className="h-8 w-8 rounded-lg border text-sm font-semibold disabled:opacity-50"
          style={current === n ? { background: "#DC5B2A", borderColor: "#DC5B2A", color: "#fff" } : { borderColor: "var(--border)" }}
        >
          {n}
        </button>
      ))}
      {error && <span className="text-xs" style={{ color: "#D0342C" }}>{error}</span>}
    </div>
  );
}
