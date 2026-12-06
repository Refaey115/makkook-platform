"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { BandChip } from "@/components/ui/primitives";
import { archiveCandidate, restoreCandidate } from "@/app/recruiter/actions";

export interface CandidateRow {
  id: string;
  name: string;
  email: string;
  role: string;
  applied: string;
  status: string;
  submitted: boolean;
  score: number | null;
  band: string | null;
  archived: boolean;
}

const MAX_COMPARE = 4;

export function CandidateTable({ rows, isAdmin }: { rows: CandidateRow[]; isAdmin: boolean }) {
  const router = useRouter();
  const [selected, setSelected] = useState<string[]>([]);
  const [pending, start] = useTransition();

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : s.length < MAX_COMPARE ? [...s, id] : s));

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 text-sm">
        <button
          type="button"
          disabled={selected.length < 2}
          onClick={() => router.push(`/recruiter/compare?ids=${selected.join(",")}`)}
          className="rounded-lg bg-brand px-4 py-2 font-medium text-white disabled:opacity-40"
        >
          Compare selected ({selected.length})
        </button>
        <span style={{ color: "var(--muted)" }}>Tick 2–{MAX_COMPARE} finished candidates to compare.</span>
        {selected.length > 0 && (
          <button type="button" onClick={() => setSelected([])} className="hover:underline" style={{ color: "var(--muted)" }}>Clear</button>
        )}
      </div>

      <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--border)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left" style={{ color: "var(--muted)" }}>
              <th className="w-10 px-4 py-3"></th>
              <th className="px-4 py-3 font-medium">Candidate</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Applied</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Score</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t" style={{ borderColor: "var(--border)" }}>
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    aria-label={`Select ${r.name} to compare`}
                    disabled={!r.submitted || (!selected.includes(r.id) && selected.length >= MAX_COMPARE)}
                    checked={selected.includes(r.id)}
                    onChange={() => toggle(r.id)}
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="font-medium">{r.name}</div>
                  <div className="text-xs" style={{ color: "var(--muted)" }}>{r.email}</div>
                </td>
                <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{r.role}</td>
                <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{r.applied}</td>
                <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{r.status}</td>
                <td className="px-4 py-3">
                  {r.score != null && r.band ? (
                    <span className="flex items-center gap-2"><strong>{r.score}</strong><BandChip band={r.band} /></span>
                  ) : (
                    <span style={{ color: "var(--muted)" }}>—</span>
                  )}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  {r.submitted && (
                    <Link href={`/recruiter/candidates/${r.id}`} className="font-medium text-brand hover:underline">View report →</Link>
                  )}
                  {isAdmin && (
                    <button
                      type="button"
                      disabled={pending}
                      onClick={() => {
                        if (!r.archived && !confirm(`Archive ${r.name}? They will be hidden from lists. You can restore them later from "Show: Archived".`)) return;
                        start(async () => {
                          await (r.archived ? restoreCandidate(r.id) : archiveCandidate(r.id));
                          setSelected((s) => s.filter((x) => x !== r.id));
                          router.refresh();
                        });
                      }}
                      className="ml-4 hover:underline disabled:opacity-50"
                      style={{ color: r.archived ? "var(--fg)" : "#D0342C" }}
                    >
                      {r.archived ? "Restore" : "Archive"}
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={7} className="px-5 py-10 text-center" style={{ color: "var(--muted)" }}>No candidates match these filters.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
