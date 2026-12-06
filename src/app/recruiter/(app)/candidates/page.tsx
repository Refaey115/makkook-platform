import Link from "next/link";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { getRecruiter } from "@/lib/auth";
import { dayStart, dayEnd, formatDay } from "@/lib/dates";
import { CandidateTable, type CandidateRow } from "@/components/recruiter/CandidateTable";

export const dynamic = "force-dynamic";

const PAGE_SIZE = 50;

type Params = { q?: string; role?: string; from?: string; to?: string; view?: string; page?: string };

const inputStyle = { borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" };

// All candidates with filters (name/email, role, applied date, archived). Filters
// live in the URL so a filtered list can be bookmarked or shared.
export default async function Candidates({ searchParams }: { searchParams: Params }) {
  const recruiter = await getRecruiter();
  const q = searchParams.q?.trim() ?? "";
  const view = searchParams.view === "archived" ? "archived" : "active";
  const page = Math.max(1, Number(searchParams.page) || 1);
  const from = dayStart(searchParams.from);
  const to = dayEnd(searchParams.to);

  const where: Prisma.CandidateWhereInput = {
    archived: view === "archived",
    ...(searchParams.role ? { roleKey: searchParams.role } : {}),
    ...(from || to ? { createdAt: { ...(from ? { gte: from } : {}), ...(to ? { lt: to } : {}) } } : {}),
    ...(q
      ? {
          OR: [
            { fullName: { contains: q, mode: "insensitive" } },
            { email: { contains: q, mode: "insensitive" } },
          ],
        }
      : {}),
  };

  const [roles, total, candidates] = await Promise.all([
    prisma.role.findMany({ orderBy: [{ sortOrder: "asc" }, { label: "asc" }] }),
    prisma.candidate.count({ where }),
    prisma.candidate.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
    }),
  ]);
  const roleLabel = new Map(roles.map((r) => [r.key, r.label]));
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const rows: CandidateRow[] = candidates.map((c) => ({
    id: c.id,
    name: c.fullName,
    email: c.email,
    role: roleLabel.get(c.roleKey) ?? c.roleKey,
    applied: formatDay(c.createdAt),
    status: c.status === "submitted" ? `Submitted${c.submittedAt ? ` ${formatDay(c.submittedAt)}` : ""}` : "In progress",
    submitted: c.status === "submitted",
    score: c.latestComposite,
    band: c.latestBand,
    archived: c.archived,
  }));

  const pageHref = (p: number) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(searchParams)) if (v && k !== "page") sp.set(k, v);
    if (p > 1) sp.set("page", String(p));
    const s = sp.toString();
    return `/recruiter/candidates${s ? `?${s}` : ""}`;
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Candidates</h1>

      <form method="get" className="flex flex-wrap items-end gap-3 rounded-2xl border p-4" style={{ borderColor: "var(--border)" }}>
        <label className="text-sm">Name or email
          <input name="q" defaultValue={q} placeholder="e.g. Ahmed" className="mt-1 block w-56 rounded-lg border px-3 py-2 text-sm" style={inputStyle} />
        </label>
        <label className="text-sm">Role
          <select name="role" defaultValue={searchParams.role ?? ""} className="mt-1 block rounded-lg border px-3 py-2 text-sm" style={inputStyle}>
            <option value="">All roles</option>
            {roles.map((r) => (
              <option key={r.key} value={r.key}>{r.label}{r.active ? "" : " (hidden)"}</option>
            ))}
          </select>
        </label>
        <label className="text-sm">Applied from
          <input type="date" name="from" defaultValue={searchParams.from ?? ""} className="mt-1 block rounded-lg border px-3 py-2 text-sm" style={inputStyle} />
        </label>
        <label className="text-sm">to
          <input type="date" name="to" defaultValue={searchParams.to ?? ""} className="mt-1 block rounded-lg border px-3 py-2 text-sm" style={inputStyle} />
        </label>
        <label className="text-sm">Show
          <select name="view" defaultValue={view} className="mt-1 block rounded-lg border px-3 py-2 text-sm" style={inputStyle}>
            <option value="active">Active</option>
            <option value="archived">Archived</option>
          </select>
        </label>
        <button type="submit" className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white">Apply</button>
        <Link href="/recruiter/candidates" className="px-2 py-2 text-sm hover:underline" style={{ color: "var(--muted)" }}>Reset</Link>
      </form>

      <p className="text-sm" style={{ color: "var(--muted)" }}>
        {total} {view === "archived" ? "archived " : ""}candidate{total === 1 ? "" : "s"}
        {pages > 1 ? ` · page ${page} of ${pages}` : ""}
      </p>

      <CandidateTable rows={rows} isAdmin={recruiter?.role === "admin"} />

      {pages > 1 && (
        <div className="flex justify-between text-sm">
          {page > 1 ? <Link href={pageHref(page - 1)} className="text-brand hover:underline">← Previous</Link> : <span />}
          {page < pages ? <Link href={pageHref(page + 1)} className="text-brand hover:underline">Next →</Link> : <span />}
        </div>
      )}
    </div>
  );
}
