import Link from "next/link";
import { prisma } from "@/lib/db";
import { PageShell } from "@/components/ui/primitives";

export const dynamic = "force-dynamic";

// Role picker (spec §4.1) — active roles from the DB, so admins can add/remove
// without a code change.
export default async function RolePicker() {
  const roles = await prisma.role.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { label: "asc" }] });

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-1 text-2xl font-semibold">Which role are you applying for?</h1>
        <p className="mb-6 text-sm" style={{ color: "var(--muted)" }}>
          Choose the role to begin your assessment.
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {roles.map((r) => (
            <Link
              key={r.key}
              href={`/candidate/${r.key}/consent`}
              className="rounded-xl border px-5 py-6 text-center text-lg font-medium transition-transform hover:scale-[1.01]"
              style={{ borderColor: "var(--border)", background: "var(--card)" }}
            >
              {r.label}
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
