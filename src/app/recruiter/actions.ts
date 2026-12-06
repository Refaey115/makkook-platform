"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getRecruiter } from "@/lib/auth";
import { writeAudit } from "@/lib/audit";
import { itemMaxScore } from "@/lib/content";
import { getSessionAssessment } from "@/app/candidate/actions";
import { finalizeReport } from "@/lib/finalize";

const NoteZ = z.object({
  candidateId: z.string(),
  body: z.string().max(5000),
  recommendation: z.enum(["proceed", "hold", "reject"]).optional().or(z.literal("")),
});

/** Add an interviewer note + optional recommendation (spec §7.3.6). */
export async function addNote(raw: z.infer<typeof NoteZ>): Promise<void> {
  const recruiter = await getRecruiter();
  if (!recruiter) throw new Error("Unauthorized");
  const input = NoteZ.parse(raw);
  if (!input.body.trim() && !input.recommendation) return;

  const note = await prisma.interviewerNote.create({
    data: {
      candidateId: input.candidateId,
      authorEmail: recruiter.email,
      body: input.body,
      recommendation: input.recommendation || null,
    },
  });
  if (input.recommendation) {
    await writeAudit({
      actorEmail: recruiter.email,
      action: "SET_RECOMMENDATION",
      target: `candidate:${input.candidateId}`,
      after: { recommendation: input.recommendation, noteId: note.id },
    });
  }
  revalidatePath(`/recruiter/candidates/${input.candidateId}`);
}

const emailZ = z.string().email();

/** Add an email to the allowlist (spec §3.3) — admin only. */
export async function addAllowlist(rawEmail: string, rawRole: string): Promise<void> {
  const recruiter = await getRecruiter();
  if (recruiter?.role !== "admin") throw new Error("Unauthorized");
  const email = emailZ.parse(rawEmail.toLowerCase().trim());
  const role = rawRole === "admin" ? "admin" : "recruiter";
  await prisma.recruiterAllowlist.upsert({
    where: { email },
    update: { role },
    create: { email, role, addedByEmail: recruiter.email },
  });
  await writeAudit({ actorEmail: recruiter.email, action: "ADD_ALLOWLIST", target: email, after: { role } });
  revalidatePath("/recruiter/admin/team");
}

/** Remove an email from the allowlist (spec §3.3) — admin only, not yourself. */
export async function removeAllowlist(rawEmail: string): Promise<void> {
  const recruiter = await getRecruiter();
  if (recruiter?.role !== "admin") throw new Error("Unauthorized");
  const email = rawEmail.toLowerCase().trim();
  if (email === recruiter.email) throw new Error("You cannot remove yourself.");
  await prisma.recruiterAllowlist.deleteMany({ where: { email } });
  await writeAudit({ actorEmail: recruiter.email, action: "REMOVE_ALLOWLIST", target: email });
  revalidatePath("/recruiter/admin/team");
}

/** Archive = hide a candidate from lists (restorable) — admin only. */
export async function archiveCandidate(candidateId: string): Promise<void> {
  const recruiter = await getRecruiter();
  if (recruiter?.role !== "admin") throw new Error("Unauthorized");
  await prisma.candidate.update({
    where: { id: candidateId },
    data: { archived: true, archivedAt: new Date(), archivedBy: recruiter.email },
  });
  await writeAudit({ actorEmail: recruiter.email, action: "ARCHIVE_CANDIDATE", target: `candidate:${candidateId}` });
  revalidatePath("/recruiter/candidates");
  revalidatePath(`/recruiter/candidates/${candidateId}`);
  revalidatePath("/recruiter/dashboard");
}

/** Undo an archive — admin only. */
export async function restoreCandidate(candidateId: string): Promise<void> {
  const recruiter = await getRecruiter();
  if (recruiter?.role !== "admin") throw new Error("Unauthorized");
  await prisma.candidate.update({
    where: { id: candidateId },
    data: { archived: false, archivedAt: null, archivedBy: null },
  });
  await writeAudit({ actorEmail: recruiter.email, action: "RESTORE_CANDIDATE", target: `candidate:${candidateId}` });
  revalidatePath("/recruiter/candidates");
  revalidatePath(`/recruiter/candidates/${candidateId}`);
  revalidatePath("/recruiter/dashboard");
}

/** Grade an open-ended answer (0..max) and re-score the report. Any recruiter. */
export async function gradeOpenAnswer(raw: { sessionId: string; itemId: string; score: number }): Promise<{ error: string } | void> {
  const recruiter = await getRecruiter();
  if (!recruiter) return { error: "Please sign in again." };
  const session = await prisma.session.findUnique({ where: { id: raw.sessionId }, include: { candidate: true } });
  if (!session || session.status !== "submitted") return { error: "This assessment isn't finished yet." };
  const assessment = await getSessionAssessment(session);
  const item = assessment.sections.flatMap((s) => s.items).find((i) => i.item_id === raw.itemId);
  if (!item || item.type !== "open") return { error: "Not an open-ended question." };
  const max = itemMaxScore(item);
  if (!Number.isInteger(raw.score) || raw.score < 0 || raw.score > max) return { error: `Grade must be 0–${max}.` };
  const response = await prisma.response.findUnique({ where: { sessionId_itemId: { sessionId: session.id, itemId: item.item_id } } });
  if (!response?.answerText) return { error: "The candidate didn't answer this question." };

  await prisma.response.update({
    where: { id: response.id },
    data: { manualScore: raw.score, rawScore: raw.score, gradedBy: recruiter.email, gradedAt: new Date() },
  });
  await finalizeReport(session.id);
  await writeAudit({
    actorEmail: recruiter.email,
    action: "GRADE_OPEN_ANSWER",
    target: `candidate:${session.candidateId}`,
    before: { itemId: item.item_id, score: response.manualScore },
    after: { itemId: item.item_id, score: raw.score },
  });
  revalidatePath(`/recruiter/candidates/${session.candidateId}`);
  revalidatePath("/recruiter/candidates");
}

/** Change a team member's access level (admin only, not your own). */
export async function setAllowlistRole(rawEmail: string, rawRole: string): Promise<{ error: string } | void> {
  const recruiter = await getRecruiter();
  if (recruiter?.role !== "admin") return { error: "Admins only." };
  const email = rawEmail.toLowerCase().trim();
  if (email === recruiter.email) return { error: "You can't change your own access level." };
  const role = rawRole === "admin" ? "admin" : "recruiter";
  const before = await prisma.recruiterAllowlist.findUnique({ where: { email } });
  if (!before) return { error: "Not on the team list." };
  await prisma.recruiterAllowlist.update({ where: { email }, data: { role } });
  await writeAudit({ actorEmail: recruiter.email, action: "SET_ROLE", target: email, before: { role: before.role }, after: { role } });
  revalidatePath("/recruiter/admin/team");
}
