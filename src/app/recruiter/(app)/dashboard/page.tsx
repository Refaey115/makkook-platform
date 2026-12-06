import Link from "next/link";
import { prisma } from "@/lib/db";
import { BandChip } from "@/components/ui/primitives";

export const dynamic = "force-dynamic";

function timeAgo(d: Date): string {
  const s = Math.floor((Date.now() - d.getTime()) / 1000);
  if (s < 3600) return `${Math.max(1, Math.floor(s / 60))}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
}

function Kpi({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border p-5" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
      <div className="text-3xl font-semibold">{value}</div>
      <div className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{label}</div>
    </div>
  );
}

// Dashboard home (spec §7.1): KPIs + activity feed of the last 25 attempts.
export default async function Dashboard() {
  const now = new Date();
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
  const weekAgo = new Date(now.getTime() - 7 * 86400_000);

  const [total, thisMonth, inProgress, submittedThisWeek, sessions, roles] = await Promise.all([
    prisma.candidate.count({ where: { archived: false } }),
    prisma.candidate.count({ where: { archived: false, createdAt: { gte: monthStart } } }),
    prisma.session.count({ where: { status: "started", candidate: { archived: false } } }),
    prisma.session.count({ where: { submittedAt: { gte: weekAgo }, candidate: { archived: false } } }),
    prisma.session.findMany({
      where: { candidate: { archived: false } },
      orderBy: { startedAt: "desc" },
      take: 25,
      include: { candidate: true },
    }),
    prisma.role.findMany(),
  ]);

  const roleLabel = new Map(roles.map((r) => [r.key, r.label]));
  const reports = await prisma.report.findMany({ where: { sessionId: { in: sessions.map((s) => s.id) } } });
  const reportBySession = new Map(reports.map((r) => [r.sessionId, r]));

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-semibold">Dashboard</h1>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Kpi label="Total candidates" value={total} />
        <Kpi label="This month" value={thisMonth} />
        <Kpi label="In progress" value={inProgress} />
        <Kpi label="Submitted this week" value={submittedThisWeek} />
      </div>

      <div className="rounded-2xl border" style={{ borderColor: "var(--border)" }}>
        <div className="flex items-center justify-between border-b px-5 py-3" style={{ borderColor: "var(--border)" }}>
          <span className="font-medium">Recent activity</span>
          <Link href="/recruiter/candidates" className="text-sm font-medium text-brand hover:underline">View all candidates →</Link>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left" style={{ color: "var(--muted)" }}>
              <th className="px-5 py-3 font-medium">Candidate</th>
              <th className="px-5 py-3 font-medium">Role</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium">Score</th>
              <th className="px-5 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {sessions.map((s) => {
              const report = reportBySession.get(s.id);
              return (
                <tr key={s.id} className="border-t" style={{ borderColor: "var(--border)" }}>
                  <td className="px-5 py-3">{s.candidate.fullName}</td>
                  <td className="px-5 py-3" style={{ color: "var(--muted)" }}>{roleLabel.get(s.candidate.roleKey) ?? s.candidate.roleKey}</td>
                  <td className="px-5 py-3">
                    {s.status === "submitted"
                      ? <span style={{ color: "var(--muted)" }}>Submitted {s.submittedAt ? timeAgo(s.submittedAt) : ""}</span>
                      : <span style={{ color: "var(--muted)" }}>In progress</span>}
                  </td>
                  <td className="px-5 py-3">
                    {report ? <span className="flex items-center gap-2"><strong>{report.composite}</strong><BandChip band={report.compositeBand} /></span> : <span style={{ color: "var(--muted)" }}>—</span>}
                  </td>
                  <td className="px-5 py-3 text-right">
                    {report ? <Link href={`/recruiter/candidates/${s.candidateId}`} className="font-medium text-brand hover:underline">View report →</Link> : null}
                  </td>
                </tr>
              );
            })}
            {sessions.length === 0 && (
              <tr><td colSpan={5} className="px-5 py-10 text-center" style={{ color: "var(--muted)" }}>No candidate attempts yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
