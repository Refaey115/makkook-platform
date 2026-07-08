import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { publicSection } from "@/lib/content";
import { getSessionAssessment } from "@/app/candidate/actions";
import { PageShell } from "@/components/ui/primitives";
import { SectionRunner } from "@/components/candidate/SectionRunner";

export const dynamic = "force-dynamic";

// Server-authoritative runner (§4.4): resolves the current section (with this
// session's generated values merged in), strips the answer key, and hands the
// client a candidate-safe section + server deadline.
export default async function RunnerPage({ params }: { params: { sessionId: string } }) {
  const session = await prisma.session.findUnique({ where: { id: params.sessionId }, include: { candidate: true } });
  if (!session) notFound();
  if (session.status !== "started") redirect("/candidate/done");

  const assessment = await getSessionAssessment(session);
  const idx = session.currentSection;
  const section = assessment.sections[idx];
  if (!section) redirect("/candidate/done");

  // Server-recorded deadline for this section (set at start / on advance).
  const tel = (session.telemetry as { sections?: { index: number; deadline: number }[] }) ?? {};
  const deadlineMs = tel.sections?.find((s) => s.index === idx)?.deadline ?? Date.now() + section.time_limit_seconds * 1000;

  return (
    <PageShell>
      <div className="mx-auto max-w-2xl">
        <SectionRunner
          key={idx} // remount fresh for each section
          sessionId={session.id}
          sectionIndex={idx}
          totalSections={assessment.sections.length}
          section={publicSection(section)}
          deadlineMs={deadlineMs}
          defaultLanguage={assessment.default_language}
        />
      </div>
    </PageShell>
  );
}
