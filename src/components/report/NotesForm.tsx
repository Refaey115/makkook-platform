"use client";

import { useState, useTransition } from "react";
import { addNote } from "@/app/recruiter/actions";

export function NotesForm({ candidateId }: { candidateId: string }) {
  const [body, setBody] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [pending, start] = useTransition();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          await addNote({ candidateId, body, recommendation: recommendation as "proceed" | "hold" | "reject" | "" });
          setBody("");
          setRecommendation("");
        });
      }}
      className="space-y-3"
    >
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Add a note…"
        rows={3}
        className="w-full rounded-lg border px-3 py-2 text-sm"
        style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" }}
      />
      <div className="flex items-center gap-3">
        <select
          value={recommendation}
          onChange={(e) => setRecommendation(e.target.value)}
          className="rounded-lg border px-3 py-2 text-sm"
          style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" }}
        >
          <option value="">Recommendation…</option>
          <option value="proceed">Proceed to interview</option>
          <option value="hold">Hold</option>
          <option value="reject">Reject</option>
        </select>
        <button type="submit" disabled={pending || (!body.trim() && !recommendation)} className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white disabled:opacity-50">
          {pending ? "Saving…" : "Save"}
        </button>
      </div>
    </form>
  );
}
