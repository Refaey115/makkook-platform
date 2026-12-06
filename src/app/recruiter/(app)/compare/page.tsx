import Link from "next/link";
import { loadReport, type LoadedReport } from "@/lib/report";
import { formatDay } from "@/lib/dates";
import { BandChip } from "@/components/ui/primitives";

export const dynamic = "force-dynamic";

const MAX = 4;
const REC_LABEL: Record<string, string> = { proceed: "Proceed", hold: "Hold", reject: "Reject" };

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <tr className="border-t align-top" style={{ borderColor: "var(--border)" }}>
      <th className="w-48 px-4 py-3 text-left font-medium" style={{ color: "var(--muted)" }}>{label}</th>
      {children}
    </tr>
  );
}

function Cell({ children, best = false }: { children: React.ReactNode; best?: boolean }) {
  return (
    <td className="px-4 py-3" style={best ? { background: "rgba(31,157,87,0.10)" } : undefined}>
      {children}
    </td>
  );
}

/** Index set of the highest values (ties all win); none if fewer than 2 values. */
function bestOf(values: (number | null)[]): Set<number> {
  const nums = values.filter((v): v is number => v != null);
  if (nums.length < 2) return new Set();
  const max = Math.max(...nums);
  if (nums.every((v) => v === max)) return new Set();
  return new Set(values.flatMap((v, i) => (v === max ? [i] : [])));
}

// Side-by-side comparison of 2–4 finished candidates (scores, sections,
// work style, integrity flags, recommendations). Best value per row is tinted.
export default async function Compare({ searchParams }: { searchParams: { ids?: string } }) {
  const ids = [...new Set((searchParams.ids ?? "").split(",").filter(Boolean))].slice(0, MAX);
  const loaded = (await Promise.all(ids.map((id) => loadReport(id)))).filter((d): d is LoadedReport => !!d);

  if (loaded.length < 2) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">Compare candidates</h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Select 2–{MAX} finished candidates on the <Link href="/recruiter/candidates" className="text-brand hover:underline">Candidates</Link> page to compare them.
        </p>
      </div>
    );
  }

  // Union of scored sections across candidates (roles may differ).
  const sectionTitles = new Map<string, string>();
  for (const d of loaded) for (const s of d.sections) if (!sectionTitles.has(s.sectionId)) sectionTitles.set(s.sectionId, s.title);
  const b5Labels = new Map<string, string>();
  for (const d of loaded) for (const b of d.bigFive) if (!b5Labels.has(b.domain)) b5Labels.set(b.domain, b.label);

  const composite = loaded.map((d) => d.report.composite);
  const bestComposite = bestOf(composite);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Compare candidates</h1>
        <Link href="/recruiter/candidates" className="text-sm text-brand hover:underline">← All candidates</Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--border)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="px-4 py-3"></th>
              {loaded.map((d) => (
                <th key={d.candidate.id} className="px-4 py-3 text-left">
                  <Link href={`/recruiter/candidates/${d.candidate.id}`} className="text-base font-semibold text-brand hover:underline">
                    {d.candidate.fullName}
                  </Link>
                  {d.candidate.archived && <span className="ml-2 text-xs" style={{ color: "var(--muted)" }}>(archived)</span>}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <Row label="Role">{loaded.map((d) => <Cell key={d.candidate.id}>{d.roleLabel}</Cell>)}</Row>
            <Row label="Applied">{loaded.map((d) => <Cell key={d.candidate.id}>{formatDay(d.candidate.createdAt)}</Cell>)}</Row>
            <Row label="Overall score">
              {loaded.map((d, i) => (
                <Cell key={d.candidate.id} best={bestComposite.has(i)}>
                  <span className="flex items-center gap-2"><strong className="text-lg">{d.report.composite}</strong><BandChip band={d.report.compositeBand} /></span>
                </Cell>
              ))}
            </Row>
            <Row label="System recommendation">{loaded.map((d) => <Cell key={d.candidate.id}>{d.recommendation.label}</Cell>)}</Row>
            <Row label="Interviewer recommendation">
              {loaded.map((d) => {
                const rec = d.notes.find((n) => n.recommendation)?.recommendation;
                return <Cell key={d.candidate.id}>{rec ? REC_LABEL[rec] ?? rec : <span style={{ color: "var(--muted)" }}>—</span>}</Cell>;
              })}
            </Row>

            {[...sectionTitles.entries()].map(([id, title]) => {
              const vals = loaded.map((d) => d.sections.find((s) => s.sectionId === id)?.score ?? null);
              const best = bestOf(vals);
              return (
                <Row key={id} label={title}>
                  {vals.map((v, i) => (
                    <Cell key={loaded[i].candidate.id} best={best.has(i)}>
                      {v == null ? <span style={{ color: "var(--muted)" }}>—</span> : <strong>{v}%</strong>}
                    </Cell>
                  ))}
                </Row>
              );
            })}

            {[...b5Labels.entries()].map(([domain, label]) => (
              <Row key={domain} label={`Work style: ${label}`}>
                {loaded.map((d) => {
                  const pct = d.bigFive.find((b) => b.domain === domain)?.pct;
                  return (
                    <Cell key={d.candidate.id}>
                      {pct == null ? (
                        <span style={{ color: "var(--muted)" }}>—</span>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className="h-2 w-24 overflow-hidden rounded-full" style={{ background: "var(--border)" }}>
                            <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
                          </div>
                          <span>{pct}%</span>
                        </div>
                      )}
                    </Cell>
                  );
                })}
              </Row>
            ))}

            <Row label="Integrity flags">
              {loaded.map((d) => (
                <Cell key={d.candidate.id}>
                  {d.flags.length === 0 ? (
                    <span style={{ color: "var(--muted)" }}>None</span>
                  ) : (
                    <ul className="space-y-1">{d.flags.map((f) => <li key={f.type}>{f.label}</li>)}</ul>
                  )}
                </Cell>
              ))}
            </Row>
            <Row label="Avg. time per question">
              {loaded.map((d) => <Cell key={d.candidate.id}>{d.avgTimeMs ? `${Math.round(d.avgTimeMs / 1000)}s` : "—"}</Cell>)}
            </Row>
          </tbody>
        </table>
      </div>
    </div>
  );
}
