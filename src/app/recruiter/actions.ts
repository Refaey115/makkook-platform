"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getRecruiter } from "@/lib/auth";
import { writeAudit } from "@/lib/audit";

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
