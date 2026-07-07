import { notFound } from "next/navigation";
import { loadReport } from "@/lib/report";
import { verifyPrintToken } from "@/lib/printToken";
import { ReportView } from "@/components/report/ReportView";

export const dynamic = "force-dynamic";

// Token-guarded print view (outside the recruiter auth group) so Puppeteer can
// render the fully-styled report to PDF (spec §7.5). Only reachable with a valid,
// short-lived signed token minted by the auth-guarded PDF route.
export default async function PrintReport({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { pt?: string };
}) {
  if (!searchParams.pt || !verifyPrintToken(searchParams.pt, params.id)) notFound();
  const data = await loadReport(params.id);
  if (!data) notFound();

  return (
    <div className="mx-auto max-w-3xl px-8 py-8">
      <div className="mb-6 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--muted)" }}>
        Makkook — candidate report · confidential
      </div>
      <ReportView data={data} printMode />
    </div>
  );
}
