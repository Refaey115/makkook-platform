import { prisma } from "@/lib/db";
import { getRecruiter } from "@/lib/auth";
import { TeamManager } from "@/components/recruiter/TeamManager";

export const dynamic = "force-dynamic";

// Allowlist management (spec §3.3, §7.6) — admin only.
export default async function TeamAdmin() {
  const recruiter = await getRecruiter();
  if (recruiter?.role !== "admin") {
    return <p className="text-sm" style={{ color: "var(--muted)" }}>Admins only.</p>;
  }

  const rows = await prisma.recruiterAllowlist.findMany({ orderBy: { addedAt: "asc" } });

  return (
    <div>
      <h1 className="mb-1 text-2xl font-semibold">Team &amp; allowlist</h1>
      <p className="mb-6 text-sm" style={{ color: "var(--muted)" }}>
        Anyone on this list can sign in via password or Google. Company-domain users are added as recruiters on their
        first sign-in; change their access level here. You can&apos;t remove yourself or change your own level.
      </p>
      <TeamManager
        selfEmail={recruiter.email}
        rows={rows.map((r) => ({
          email: r.email,
          role: r.role,
          addedByEmail: r.addedByEmail,
          lastLoginAt: r.lastLoginAt ? r.lastLoginAt.toISOString() : null,
        }))}
      />
    </div>
  );
}
