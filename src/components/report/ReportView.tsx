import { BandChip } from "@/components/ui/primitives";
import { BAND_COLOR, type Band } from "@/lib/scoring/bands";
import { NotesForm } from "@/components/report/NotesForm";
import type { LoadedReport } from "@/lib/report";

const SUMMARY: Record<string, string> = {
  Excellent: "Top-tier result — well above the bar across the board.",
  Strong: "A strong result — above the bar for this role.",
  "Meets bar": "Meets the bar — borderline; weigh against other signals.",
  "Below bar": "Below the bar for this role on this assessment.",
};

function ScoreEntry({ e }: { e: { title: string; score: number; text: string } }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between text-sm">
        <span className="font-medium">{e.title}</span>
        <span style={{ color: "var(--muted)" }}>{e.score}%</span>
      </div>
      <p className="text-sm" style={{ color: "var(--muted)" }}>{e.text}</p>
    </div>
  );
}

/** Inline candidate report (spec §7.3). `printMode` hides interactive controls
 *  for the Puppeteer PDF. */
export function ReportView({ data, printMode = false }: { data: LoadedReport; printMode?: boolean }) {
  const { report } = data;
  const strengths = report.strengths as { title: string; score: number; text: string }[];
  const dev = report.developmentAreas as { title: string; score: number; text: string }[];
  const minutes = Math.round(data.totalTimeMs / 60000);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{data.candidate.fullName}</h1>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            {data.roleLabel} · {data.candidate.email}
            {data.candidate.phone ? ` · ${data.candidate.phone}` : ""}
            {" · "}submitted {data.submittedAt ? data.submittedAt.toISOString().slice(0, 10) : "—"} · {minutes} min
          </p>
        </div>
        <BandChip band={report.compositeBand} />
      </div>

      {/* Composite card */}
      <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
        <div className="flex items-end gap-4">
          <div className="text-5xl font-bold" style={{ color: BAND_COLOR[report.compositeBand as Band] ?? "var(--fg)" }}>
            {report.composite}
          </div>
          <div className="pb-1">
            <BandChip band={report.compositeBand} />
            <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{SUMMARY[report.compositeBand] ?? ""}</p>
          </div>
        </div>
      </div>

      {/* Section bars */}
      <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
        <h2 className="mb-4 text-lg font-semibold">Section breakdown</h2>
        <div className="space-y-4">
          {data.sections.map((s) => (
            <div key={s.sectionId}>
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-medium">{s.title}</span>
                <span style={{ color: "var(--muted)" }}>{s.score}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full" style={{ background: "var(--border)" }}>
                <div className="h-full rounded-full" style={{ width: `${s.score}%`, background: BAND_COLOR[s.band] }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strengths & development areas */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
          <h2 className="mb-3 text-lg font-semibold">Strengths</h2>
          {strengths.map((e, i) => <ScoreEntry key={i} e={e} />)}
        </div>
        <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
          <h2 className="mb-3 text-lg font-semibold">Development areas</h2>
          {dev.map((e, i) => <ScoreEntry key={i} e={e} />)}
        </div>
      </div>

      {/* Item-by-item review */}
      <details className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }} open={printMode}>
        <summary className="cursor-pointer text-lg font-semibold">Item-by-item review ({data.items.length})</summary>
        <div className="mt-4 space-y-4">
          {data.items.map((it) => (
            <div key={it.itemId} className="border-t pt-3 text-sm" style={{ borderColor: "var(--border)" }}>
              <div className="mb-1 flex justify-between">
                <span className="font-medium">{it.sectionTitle}</span>
                <span style={{ color: "var(--muted)" }}>{(it.timeMs / 1000).toFixed(1)}s · {it.rawScore > 0 ? "correct" : "incorrect"}</span>
              </div>
              <p className="mb-1">{it.prompt}</p>
              <p style={{ color: "var(--muted)" }}>
                Picked: <strong>{it.options.find((o) => o.id === it.chosen)?.text ?? it.chosen}</strong>
                {it.correctText && it.correctId !== it.chosen ? <> · Best: {it.correctText}</> : null}
              </p>
            </div>
          ))}
        </div>
      </details>

      {/* Notes + recommendation (interactive; hidden in the PDF) */}
      <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
        <h2 className="mb-3 text-lg font-semibold">Interviewer notes &amp; recommendation</h2>
        <div className="mb-4 space-y-3">
          {data.notes.map((n) => (
            <div key={n.id} className="rounded-lg border p-3 text-sm" style={{ borderColor: "var(--border)" }}>
              <div className="mb-1 flex justify-between text-xs" style={{ color: "var(--muted)" }}>
                <span>{n.authorEmail}</span>
                <span>{n.createdAt.toISOString().slice(0, 10)}{n.recommendation ? ` · ${n.recommendation}` : ""}</span>
              </div>
              {n.body && <p>{n.body}</p>}
            </div>
          ))}
          {data.notes.length === 0 && <p className="text-sm" style={{ color: "var(--muted)" }}>No notes yet.</p>}
        </div>
        {!printMode && <NotesForm candidateId={data.candidate.id} />}
      </div>
    </div>
  );
}
