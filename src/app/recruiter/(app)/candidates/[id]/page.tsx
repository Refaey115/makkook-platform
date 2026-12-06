import Link from "next/link";
import { notFound } from "next/navigation";
import { loadReport } from "@/lib/report";
import { getRecruiter } from "@/lib/auth";
import { writeAudit } from "@/lib/audit";
import { ReportView } from "@/components/report/ReportView";
import { ArchiveToggle } from "@/components/recruiter/ArchiveToggle";

export const dynamic = "force-dynamic";

export default async function CandidateReport({ params }: { params: { id: string } }) {
  const data = await loadReport(params.id);
  if (!data) notFound();

  const recruiter = await getRecruiter();
  if (recruiter) {
    await writeAudit({ actorEmail: recruiter.email, action: "VIEWED_REPORT", target: `candidate:${params.id}` });
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <Link href="/recruiter/candidates" className="text-sm text-brand hover:underline">← All candidates</Link>
        <div className="flex items-center gap-3">
          {data.candidate.archived && (
            <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ background: "var(--border)" }}>Archived</span>
          )}
          {recruiter?.role === "admin" && (
            <ArchiveToggle candidateId={params.id} name={data.candidate.fullName} archived={data.candidate.archived} />
          )}
          <a href={`/api/report/${params.id}/pdf`} className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white">
            Download PDF
          </a>
        </div>
      </div>
      <ReportView data={data} />
    </div>
  );
}
