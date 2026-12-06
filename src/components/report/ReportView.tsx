import { BandChip } from "@/components/ui/primitives";
import { BAND_COLOR, type Band } from "@/lib/scoring/bands";
import { NotesForm } from "@/components/report/NotesForm";
import { GradeControl } from "@/components/report/GradeControl";
import type { LoadedReport, RadarAxis } from "@/lib/report";

// Interviewer report (CPS spec §6.1): header → score cards → radar + flags →
// section bars → strengths/dev → Big Five profile → stage-by-stage review with
// rationale → timeline → notes. Also rendered by Puppeteer for the PDF.

const SUMMARY: Record<string, string> = {
  Exceptional: "Top-tier result — well above the bar across the board.",
  Strong: "A strong result — above the bar for this role.",
  Threshold: "At the threshold — usable signal; weigh against other evidence.",
  Below: "Below the bar for this role on this assessment.",
};

function scoreColor(score: number, max: number): string {
  if (max === 0) return "var(--muted)";
  const r = score / max;
  return r >= 0.8 ? BAND_COLOR.Exceptional : r >= 0.6 ? BAND_COLOR.Strong : r >= 0.4 ? BAND_COLOR.Threshold : BAND_COLOR.Below;
}

/** Pure-SVG radar chart — the report's primary visual (spec §6.1). */
function Radar({ axes }: { axes: RadarAxis[] }) {
  if (axes.length < 3) return null;
  const size = 340;
  const cx = size / 2;
  const cy = size / 2 + 6;
  const R = size / 2 - 58;
  const pt = (i: number, r: number) => {
    const a = (Math.PI * 2 * i) / axes.length - Math.PI / 2;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  };
  const ring = (f: number) => axes.map((_, i) => pt(i, R * f).join(",")).join(" ");
  const data = axes.map((ax, i) => pt(i, R * Math.max(0.04, ax.value)).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="w-full max-w-sm">
      {[1 / 3, 2 / 3, 1].map((f) => (
        <polygon key={f} points={ring(f)} fill="none" stroke="var(--border)" strokeWidth={1} />
      ))}
      {axes.map((_, i) => {
        const [x, y] = pt(i, R);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="var(--border)" strokeWidth={1} />;
      })}
      <polygon points={data} fill="#DC5B2A33" stroke="#DC5B2A" strokeWidth={2} />
      {axes.map((ax, i) => {
        const [x, y] = pt(i, R * Math.max(0.04, ax.value));
        return <circle key={i} cx={x} cy={y} r={3.5} fill="#DC5B2A" />;
      })}
      {axes.map((ax, i) => {
        const [x, y] = pt(i, R + 26);
        const words = ax.label.split(" ");
        const line1 = words.slice(0, 2).join(" ");
        const line2 = words.slice(2).join(" ");
        return (
          <text key={i} x={x} y={y} textAnchor="middle" fontSize={10} fill="var(--fg)">
            <tspan x={x} dy={line2 ? "-0.3em" : "0.3em"}>{line1}</tspan>
            {line2 && <tspan x={x} dy="1.1em">{line2}</tspan>}
            <tspan x={x} dy="1.1em" fill="var(--muted)">{ax.raw}</tspan>
          </text>
        );
      })}
    </svg>
  );
}

/** Per-stage answer-time sparkline (spec §6.1) — spikes are interview talking points. */
function Timeline({ points }: { points: { timeMs: number; limitMs: number; timedOut: boolean }[] }) {
  if (points.length < 2) return null;
  const w = 640;
  const h = 90;
  const pad = 8;
  const maxMs = Math.max(...points.map((p) => p.limitMs));
  const x = (i: number) => pad + (i * (w - 2 * pad)) / (points.length - 1);
  const y = (ms: number) => h - pad - (Math.min(ms, maxMs) / maxMs) * (h - 2 * pad);
  const line = points.map((p, i) => `${x(i)},${y(p.timeMs)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full">
      <line x1={pad} x2={w - pad} y1={y(maxMs)} y2={y(maxMs)} stroke="#D0342C55" strokeDasharray="4 4" />
      <polyline points={line} fill="none" stroke="#DC5B2A" strokeWidth={2} />
      {points.map((p, i) => (
        <circle key={i} cx={x(i)} cy={y(p.timeMs)} r={3} fill={p.timedOut ? "#D0342C" : "#DC5B2A"} />
      ))}
    </svg>
  );
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
      {children}
    </div>
  );
}

export function ReportView({ data, printMode = false }: { data: LoadedReport; printMode?: boolean }) {
  const { report } = data;
  const minutes = Math.round(data.totalTimeMs / 60000);

  return (
    <div className="space-y-6">
      {data.pendingGrades > 0 && !printMode && (
        <a href="#review" className="block rounded-2xl border-2 px-5 py-3 text-sm" style={{ borderColor: "#E0A800", background: "rgba(224,168,0,0.08)" }}>
          <strong>{data.pendingGrades} written answer{data.pendingGrades === 1 ? "" : "s"} awaiting grading.</strong>{" "}
          The score below leaves {data.pendingGrades === 1 ? "it" : "them"} out until graded — grade in the question review ↓
        </a>
      )}
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-semibold">{data.candidate.fullName}</h1>
          <p className="text-sm" style={{ color: "var(--muted)" }}>
            {data.roleLabel} · {data.candidate.email}
            {data.candidate.phone ? ` · ${data.candidate.phone}` : ""} · submitted{" "}
            {data.submittedAt ? data.submittedAt.toISOString().slice(0, 10) : "—"} · {minutes} min · took it in{" "}
            {data.language === "ar" ? "Arabic" : "English"}
          </p>
          {data.profile && (
            <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
              {[
                data.profile.age ? `Age ${data.profile.age}` : null,
                data.profile.educationLevel,
                data.profile.fieldOfStudy,
                data.profile.yearsExperience ? `${data.profile.yearsExperience} experience` : null,
                data.profile.employmentStatus,
                data.profile.jobTitle,
                data.profile.area,
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          )}
        </div>
        <BandChip band={report.compositeBand} />
      </div>

      {/* Score cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Card>
          <div className="text-4xl font-bold" style={{ color: BAND_COLOR[report.compositeBand as Band] ?? "var(--fg)" }}>
            {report.composite}
          </div>
          <div className="mt-1 text-sm" style={{ color: "var(--muted)" }}>Composite (0–100)</div>
        </Card>
        <Card>
          <div className="text-2xl font-semibold pt-1"><BandChip band={report.compositeBand} /></div>
          <div className="mt-2 text-sm" style={{ color: "var(--muted)" }}>{SUMMARY[report.compositeBand] ?? ""}</div>
        </Card>
        <Card>
          <div className="text-4xl font-bold">{data.roleEarned ? `${data.roleEarned.got}/${data.roleEarned.max}` : "—"}</div>
          <div className="mt-1 text-sm" style={{ color: "var(--muted)" }}>Role-specific score</div>
        </Card>
        <Card>
          <div className="text-4xl font-bold">{(data.avgTimeMs / 1000).toFixed(0)}s</div>
          <div className="mt-1 text-sm" style={{ color: "var(--muted)" }}>Avg time per question</div>
        </Card>
      </div>

      {/* Radar + integrity flags */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="mb-2 text-lg font-semibold">Competency radar</h2>
          <div className="flex justify-center"><Radar axes={data.radar} /></div>
        </Card>
        <div className="space-y-4">
          <Card>
            <h2 className="mb-3 text-lg font-semibold">Integrity flags</h2>
            {data.flags.length === 0 ? (
              <span className="rounded-full px-3 py-1 text-sm font-semibold text-white" style={{ background: BAND_COLOR.Exceptional }}>
                Clean session
              </span>
            ) : (
              <div className="space-y-2">
                {data.flags.map((f, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 shrink-0 rounded-md px-2 py-1 text-xs font-semibold leading-tight text-white" style={{ background: BAND_COLOR.Threshold }}>
                      {f.label}
                    </span>
                    <span style={{ color: "var(--muted)" }}>{f.detail}</span>
                  </div>
                ))}
              </div>
            )}
            <p className="mt-3 text-xs" style={{ color: "var(--muted)" }}>
              Flags are interview talking points, not automatic disqualifiers.
            </p>
          </Card>
          <Card>
            <h2 className="mb-3 text-lg font-semibold">Section breakdown</h2>
            <div className="space-y-3">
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
          </Card>
        </div>
      </div>

      {/* Key strengths & weak points — bullet lists (also the PDF section) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Key strengths</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            {data.recommendation.strengths.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
            {data.recommendation.strengths.length === 0 && <li style={{ color: "var(--muted)" }}>None stood out.</li>}
          </ul>
        </Card>
        <Card>
          <h2 className="mb-3 text-lg font-semibold">Weak points</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            {data.recommendation.weakPoints.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
            {data.recommendation.weakPoints.length === 0 && <li style={{ color: "var(--muted)" }}>No significant weak points.</li>}
          </ul>
        </Card>
      </div>

      {/* Big Five work-style profile (not part of the composite) */}
      {data.bigFive.length > 0 && (
        <Card>
          <h2 className="mb-1 text-lg font-semibold">Work-style profile (Big Five)</h2>
          <p className="mb-4 text-xs" style={{ color: "var(--muted)" }}>
            Self-reported personality context — deliberately NOT part of the 0–100 score. There are no good or bad profiles.
          </p>
          <div className="space-y-3">
            {data.bigFive.map((d) => (
              <div key={d.domain}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium">{d.label}</span>
                  <span style={{ color: "var(--muted)" }}>{d.pct}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: "var(--border)" }}>
                  <div className="h-full rounded-full" style={{ width: `${d.pct}%`, background: "#DC5B2A" }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Stage-by-stage / item review — on-screen only, excluded from the PDF */}
      {!printMode && (
      <details id="review" className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }} open={data.cpsItems.length > 0 || data.pendingGrades > 0}>
        <summary className="cursor-pointer text-lg font-semibold">
          Question-by-question review ({data.items.length})
        </summary>
        <div className="mt-4 space-y-4">
          {data.items.map((it) => (
            <div key={it.itemId} className="border-t pt-3 text-sm" style={{ borderColor: "var(--border)" }}>
              <div className="mb-1 flex flex-wrap justify-between gap-2">
                <span className="font-medium">
                  {it.isCps ? `${it.scenario} · Stage ${it.stage} — ${it.competency}` : it.sectionTitle}
                </span>
                <span className="flex items-center gap-2">
                  {it.isOpen && it.answerText && !it.graded ? (
                    <span className="rounded px-2 py-0.5 text-xs font-bold" style={{ background: "rgba(224,168,0,0.2)" }}>Not graded</span>
                  ) : (
                  <span className="rounded px-2 py-0.5 text-xs font-bold text-white" style={{ background: scoreColor(it.score, it.maxScore) }}>
                    {it.score}/{it.maxScore}
                  </span>
                  )}
                  <span style={{ color: "var(--muted)" }}>{(it.timeMs / 1000).toFixed(1)}s / {it.limitSec}s</span>
                </span>
              </div>
              <p className="mb-1" dir="auto">{it.prompt}</p>
              {it.isOpen ? (
                <>
                  <p className="whitespace-pre-wrap rounded-lg border px-3 py-2" style={{ borderColor: "var(--border)" }} dir="auto">
                    {it.answerText ?? <span style={{ color: "var(--muted)" }}>— no answer —</span>}
                  </p>
                  {it.gradingGuide && (
                    <p className="mt-1 text-xs" style={{ color: "var(--muted)" }} dir="auto">Grading guide: {it.gradingGuide}</p>
                  )}
                  {it.answerText && (
                    <GradeControl sessionId={data.sessionId} itemId={it.itemId} max={it.maxScore} current={it.graded ? it.score : null} />
                  )}
                </>
              ) : (
              <p style={{ color: "var(--muted)" }} dir="auto">
                Picked: <strong>{it.chosenText}</strong>
                {it.bestText ? <> · Best: {it.bestText}</> : null}
              </p>
              )}
              {it.rationale && (
                <p className="mt-1 rounded-lg border px-3 py-1.5 text-xs" style={{ borderColor: "var(--border)", color: "var(--muted)" }} dir="auto">
                  {it.rationale}
                </p>
              )}
            </div>
          ))}
        </div>
      </details>
      )}

      {/* System recommendation (auto-generated from the answers) */}
      <Card>
        <div className="mb-3 flex items-center gap-3">
          <h2 className="text-lg font-semibold">System recommendation</h2>
          <span
            className="rounded-full px-3 py-1 text-sm font-semibold text-white"
            style={{
              background:
                data.recommendation.verdict === "proceed"
                  ? BAND_COLOR.Exceptional
                  : data.recommendation.verdict === "hold"
                    ? BAND_COLOR.Threshold
                    : BAND_COLOR.Below,
            }}
          >
            {data.recommendation.label}
          </span>
        </div>
        <p className="mb-3 text-sm leading-relaxed">{data.recommendation.paragraph}</p>
        <ul className="list-disc space-y-1.5 pl-5 text-sm" style={{ color: "var(--muted)" }}>
          {data.recommendation.points.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>
        <p className="mt-3 text-xs" style={{ color: "var(--muted)" }}>
          Generated automatically from the assessment answers — the interviewer&apos;s judgment below can override it.
        </p>
      </Card>

      {/* Timeline sparkline */}
      {data.timeline.length > 1 && (
        <Card>
          <h2 className="mb-1 text-lg font-semibold">Answer-time timeline (role-specific stages)</h2>
          <p className="mb-3 text-xs" style={{ color: "var(--muted)" }}>
            Dashed line = the 120s stage limit. Red dots = timed-out stages. Spikes and dips are interview talking points.
          </p>
          <Timeline points={data.timeline} />
        </Card>
      )}

      {/* Manual notes + override */}
      <Card>
        <h2 className="mb-3 text-lg font-semibold">Interviewer override &amp; notes</h2>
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
      </Card>
    </div>
  );
}
