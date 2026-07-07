import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { PageShell, Card } from "@/components/ui/primitives";

export const dynamic = "force-dynamic";

// Consent screen (spec §4.2, §4.5): what's measured, retention, withdrawal,
// accommodations.
export default async function Consent({ params }: { params: { role: string } }) {
  const role = await prisma.role.findUnique({ where: { key: params.role } });
  if (!role || !role.active) notFound();

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl">
        <Card>
          <h1 className="mb-1 text-2xl font-semibold">Consent</h1>
          <p className="mb-4 text-sm" style={{ color: "var(--muted)" }}>
            {role.label} assessment
          </p>
          <ul className="mb-6 space-y-2 text-sm" style={{ color: "var(--muted)" }}>
            <li><strong>What&apos;s measured.</strong> Your reasoning and role-relevant judgment, from timed multiple-choice questions.</li>
            <li><strong>Who sees it.</strong> The Makkook hiring team, as one input among several.</li>
            <li><strong>Retention.</strong> Your responses are kept for up to 24 months, then anonymized.</li>
            <li><strong>Your rights.</strong> You may withdraw at any time. For accommodations, email <a className="text-brand underline" href="mailto:careers@makkook.com">careers@makkook.com</a>.</li>
          </ul>
          <Link href={`/candidate/${role.key}/info`} className="inline-block rounded-lg bg-brand px-5 py-2.5 font-medium text-white">
            I consent — continue
          </Link>
        </Card>
      </div>
    </PageShell>
  );
}
