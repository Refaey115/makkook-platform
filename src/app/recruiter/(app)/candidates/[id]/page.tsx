import Link from "next/link";
import { notFound } from "next/navigation";
import { loadReport } from "@/lib/report";
import { getRecruiter } from "@/lib/auth";
import { writeAudit } from "@/lib/audit";
import { ReportView } from "@/components/report/ReportView";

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
        <Link href="/recruiter/dashboard" className="text-sm text-brand hover:underline">← All candidates</Link>
        <a href={`/api/report/${params.id}/pdf`} className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white">
          Download PDF
        </a>
      </div>
      <ReportView data={data} />
    </div>
  );
}
