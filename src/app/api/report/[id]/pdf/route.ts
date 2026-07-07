import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getRecruiter } from "@/lib/auth";
import { writeAudit } from "@/lib/audit";
import { renderReportPdf, pdfFilename } from "@/lib/pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// GET → WYSIWYG PDF of a candidate's report (spec §7.5). Recruiter-guarded.
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const recruiter = await getRecruiter();
  if (!recruiter) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const candidate = await prisma.candidate.findUnique({ where: { id: params.id } });
  if (!candidate) return NextResponse.json({ error: "not found" }, { status: 404 });

  const pdf = await renderReportPdf(params.id);
  await writeAudit({ actorEmail: recruiter.email, action: "EXPORTED", target: `candidate:${params.id}`, after: { format: "pdf" } });

  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="${pdfFilename(candidate.fullName, candidate.roleKey)}"`,
      "cache-control": "no-store",
    },
  });
}
