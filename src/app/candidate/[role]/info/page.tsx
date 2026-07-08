import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { PageShell, Card } from "@/components/ui/primitives";
import { InfoForm } from "@/components/candidate/InfoForm";

export const dynamic = "force-dynamic";

// Basic info (spec §4.2) — required so the recruiter can contact the candidate.
export default async function Info({ params }: { params: { role: string } }) {
  const role = await prisma.role.findUnique({ where: { key: params.role } });
  if (!role || !role.active) notFound();

  return (
    <PageShell>
      <div className="mx-auto max-w-xl">
        <Card>
          <h1 className="mb-1 text-2xl font-semibold">About you</h1>
          <p className="mb-5 text-sm" style={{ color: "var(--muted)" }}>
            For the <strong>{role.label}</strong> role. This background is shared with the hiring
            team alongside your results. The next screen starts a timed assessment.
          </p>
          <InfoForm roleKey={role.key} />
        </Card>
      </div>
    </PageShell>
  );
}
