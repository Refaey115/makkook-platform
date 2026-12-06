import Link from "next/link";
import { prisma } from "@/lib/db";
import { getRecruiter } from "@/lib/auth";
import { loadScoringConfig } from "@/lib/config";
import type { ContentOption, LText } from "@/lib/content";
import type { SectionMeta } from "@/lib/questionBank";
import { QuestionsManager, type SectionView } from "@/components/recruiter/QuestionsManager";

export const dynamic = "force-dynamic";

// Admin → Questions: view and edit each role's test, or the shared bank (work
// style, logic, communication) used by every role.
export default async function QuestionsAdmin({ searchParams }: { searchParams: { role?: string } }) {
  const recruiter = await getRecruiter();
  if (recruiter?.role !== "admin") {
    return <p className="text-sm" style={{ color: "var(--muted)" }}>Admins only.</p>;
  }

  const roles = await prisma.role.findMany({ orderBy: [{ sortOrder: "asc" }, { label: "asc" }] });
  const view = searchParams.role === "shared" ? "shared" : roles.find((r) => r.key === searchParams.role)?.key ?? roles[0]?.key ?? "shared";
  const role = roles.find((r) => r.key === view);

  const usage = await prisma.roleSection.groupBy({ by: ["sectionId"], where: { enabled: true }, _count: { _all: true } });
  const usedBy = new Map(usage.map((u) => [u.sectionId, u._count._all]));

  type Sec = Awaited<ReturnType<typeof prisma.questionSection.findMany<{ include: { questions: true } }>>>[number];
  const toView = (s: Sec, link?: { enabled: boolean; timeLimitSec: number | null; excludedItemKeys: string[] }): SectionView => {
    const meta = (s.meta as SectionMeta | null) ?? null;
    const excluded = new Set(link?.excludedItemKeys ?? []);
    return {
      id: s.id,
      shared: s.ownerRoleKey === null,
      titleEn: s.titleEn,
      titleAr: s.titleAr,
      scenarioTitle: meta?.scenario_title?.en ?? null,
      timeLimitSec: s.timeLimitSec,
      roleTimeLimitSec: link?.timeLimitSec ?? null,
      linkEnabled: link?.enabled ?? null,
      scored: s.scored,
      usedBy: usedBy.get(s.id) ?? 0,
      questions: [...s.questions]
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .map((q) => ({
          id: q.id,
          itemKey: q.itemKey,
          type: q.type,
          promptEn: q.promptEn,
          promptAr: q.promptAr,
          options: (q.options as unknown as ContentOption[]) ?? [],
          gradingGuide: (q.gradingGuide as LText | null) ?? null,
          maxScore: q.maxScore,
          enabled: q.enabled,
          inRole: link && s.ownerRoleKey === null ? !excluded.has(q.itemKey) : null,
        })),
    };
  };

  let sections: SectionView[];
  if (view === "shared") {
    const order = ["big_five", "logic", "communication"];
    const shared = await prisma.questionSection.findMany({ where: { ownerRoleKey: null }, include: { questions: true } });
    shared.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
    sections = shared.map((s) => toView(s));
  } else {
    const links = await prisma.roleSection.findMany({
      where: { roleKey: view },
      orderBy: { sortOrder: "asc" },
      include: { section: { include: { questions: true } } },
    });
    sections = links.map((l) => toView(l.section, l));
  }

  const weightGroups = role
    ? Object.keys((role.weights as Record<string, number> | null) ?? loadScoringConfig().config.roles[role.key]?.weights ?? { role_judgment: 1 })
        .filter((g) => g !== "logic" && g !== "communication")
    : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="mb-1 text-2xl font-semibold">Questions</h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Changes apply to candidates who start the test <strong>after</strong> you save. Anyone already taking it, and every past
          report, keeps the version they started with.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {roles.map((r) => (
          <Link
            key={r.key}
            href={`/recruiter/admin/questions?role=${r.key}`}
            className="rounded-full border px-3 py-1.5 text-sm"
            style={view === r.key ? { background: "#DC5B2A", borderColor: "#DC5B2A", color: "#fff" } : { borderColor: "var(--border)" }}
          >
            {r.label}{r.active ? "" : " (hidden)"}
          </Link>
        ))}
        <Link
          href="/recruiter/admin/questions?role=shared"
          className="rounded-full border px-3 py-1.5 text-sm"
          style={view === "shared" ? { background: "#DC5B2A", borderColor: "#DC5B2A", color: "#fff" } : { borderColor: "var(--border)" }}
        >
          Shared bank (all roles)
        </Link>
      </div>

      <QuestionsManager
        key={view}
        roleKey={view === "shared" ? null : view}
        roleLabel={role?.label ?? "Shared bank"}
        sections={sections}
        weightGroups={weightGroups}
      />
    </div>
  );
}
