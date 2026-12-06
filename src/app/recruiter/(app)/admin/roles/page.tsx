import { prisma } from "@/lib/db";
import { getRecruiter } from "@/lib/auth";
import { RolesManager } from "@/components/recruiter/RolesManager";

export const dynamic = "force-dynamic";

// Admin → Roles: rename, show/hide on the candidate role picker, order, add.
export default async function RolesAdmin() {
  const recruiter = await getRecruiter();
  if (recruiter?.role !== "admin") {
    return <p className="text-sm" style={{ color: "var(--muted)" }}>Admins only.</p>;
  }

  const [roles, counts, questionCounts] = await Promise.all([
    prisma.role.findMany({ orderBy: [{ sortOrder: "asc" }, { label: "asc" }] }),
    prisma.candidate.groupBy({ by: ["roleKey"], _count: { _all: true } }),
    prisma.roleSection.findMany({
      where: { enabled: true },
      select: { roleKey: true, excludedItemKeys: true, section: { select: { questions: { where: { enabled: true }, select: { itemKey: true } } } } },
    }),
  ]);
  const candidatesBy = new Map(counts.map((c) => [c.roleKey, c._count._all]));
  const questionsBy = new Map<string, number>();
  for (const l of questionCounts) {
    const excluded = new Set(l.excludedItemKeys);
    const n = l.section.questions.filter((q) => !excluded.has(q.itemKey)).length;
    questionsBy.set(l.roleKey, (questionsBy.get(l.roleKey) ?? 0) + n);
  }

  return (
    <div>
      <h1 className="mb-1 text-2xl font-semibold">Roles</h1>
      <p className="mb-6 text-sm" style={{ color: "var(--muted)" }}>
        Roles marked <strong>Shown</strong> appear on the candidate&apos;s &quot;Which role are you applying for?&quot; page, in this order.
        Candidates keep the role they applied for. New roles start hidden so you can review their questions first.
      </p>
      <RolesManager
        roles={roles.map((r) => ({
          key: r.key,
          label: r.label,
          active: r.active,
          candidates: candidatesBy.get(r.key) ?? 0,
          questions: questionsBy.get(r.key) ?? 0,
        }))}
      />
    </div>
  );
}
