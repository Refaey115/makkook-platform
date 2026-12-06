"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { getRecruiter } from "@/lib/auth";
import { writeAudit } from "@/lib/audit";
import { invalidateAssessments } from "@/lib/assessments";
import { QuestionInputZ, toStoredOptions, firstError } from "@/lib/questionValidation";

// Admin → Questions. Edits apply to candidates who start AFTER the change; anyone
// already in a test (and every past report) keeps the version they started on.
// Errors are returned, not thrown, so the admin sees the real message.

type Result = { error: string } | { ok: true };

async function requireAdmin() {
  const r = await getRecruiter();
  return r?.role === "admin" ? r : null;
}

function done() {
  invalidateAssessments();
  revalidatePath("/recruiter/admin/questions");
  revalidatePath("/recruiter/admin/roles");
}

/** Create or edit a question. Type can't change on an existing question. */
export async function saveQuestion(raw: { id?: string; sectionId: string; input: unknown }): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  const parsed = QuestionInputZ.safeParse(raw.input);
  if (!parsed.success) return { error: firstError(parsed.error) };
  const q = parsed.data;

  const section = await prisma.questionSection.findUnique({ where: { id: raw.sectionId } });
  if (!section) return { error: "Section not found." };

  const data = {
    promptEn: q.promptEn,
    promptAr: q.promptAr,
    ...(q.type === "mcq" ? { options: toStoredOptions(q.options) as unknown as object } : {}),
    ...(q.type === "open"
      ? { options: [], maxScore: q.maxScore, gradingGuide: q.guideEn || q.guideAr ? { en: q.guideEn, ar: q.guideAr } : Prisma.DbNull }
      : {}),
    updatedBy: admin.email,
  };

  if (raw.id) {
    const before = await prisma.question.findUnique({ where: { id: raw.id } });
    if (!before || before.sectionId !== raw.sectionId) return { error: "Question not found." };
    if (before.type !== q.type) return { error: "A question's type can't be changed — add a new question instead." };
    await prisma.question.update({ where: { id: raw.id }, data });
    await writeAudit({
      actorEmail: admin.email,
      action: "EDIT_QUESTION",
      target: `question:${before.itemKey}`,
      before: { promptEn: before.promptEn, options: before.options, maxScore: before.maxScore },
      after: { promptEn: q.promptEn, ...(q.type === "mcq" ? { options: data.options } : {}), ...(q.type === "open" ? { maxScore: q.maxScore } : {}) },
    });
  } else {
    if (q.type === "likert") return { error: "New work-style (likert) questions can't be added here." };
    const max = await prisma.question.aggregate({ where: { sectionId: section.id }, _max: { sortOrder: true } });
    const itemKey = `${section.key}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
    await prisma.question.create({
      data: { ...data, sectionId: section.id, itemKey, type: q.type, sortOrder: (max._max.sortOrder ?? -1) + 1 },
    });
    await writeAudit({ actorEmail: admin.email, action: "ADD_QUESTION", target: `question:${itemKey}`, after: { section: section.key, type: q.type, promptEn: q.promptEn } });
  }
  done();
  return { ok: true };
}

/** Enable / disable a question everywhere it is used. */
export async function setQuestionEnabled(id: string, enabled: boolean): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  const q = await prisma.question.update({ where: { id }, data: { enabled, updatedBy: admin.email } }).catch(() => null);
  if (!q) return { error: "Question not found." };
  await writeAudit({ actorEmail: admin.email, action: enabled ? "ENABLE_QUESTION" : "DISABLE_QUESTION", target: `question:${q.itemKey}` });
  done();
  return { ok: true };
}

/** Include / leave out a shared-bank question for one role only. */
export async function setQuestionInRole(roleKey: string, sectionId: string, itemKey: string, included: boolean): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  const link = await prisma.roleSection.findUnique({ where: { roleKey_sectionId: { roleKey, sectionId } } });
  if (!link) return { error: "This section isn't part of the role." };
  const excluded = new Set(link.excludedItemKeys);
  if (included) excluded.delete(itemKey);
  else excluded.add(itemKey);
  await prisma.roleSection.update({ where: { roleKey_sectionId: { roleKey, sectionId } }, data: { excludedItemKeys: [...excluded] } });
  await writeAudit({ actorEmail: admin.email, action: included ? "INCLUDE_QUESTION" : "EXCLUDE_QUESTION", target: `role:${roleKey}`, after: { itemKey } });
  done();
  return { ok: true };
}

/** Move a question up/down within its section. */
export async function moveQuestion(id: string, direction: "up" | "down"): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  const q = await prisma.question.findUnique({ where: { id } });
  if (!q) return { error: "Question not found." };
  const list = await prisma.question.findMany({ where: { sectionId: q.sectionId }, orderBy: { sortOrder: "asc" } });
  const i = list.findIndex((x) => x.id === id);
  const j = direction === "up" ? i - 1 : i + 1;
  if (j < 0 || j >= list.length) return { ok: true };
  [list[i], list[j]] = [list[j], list[i]];
  await prisma.$transaction(list.map((x, idx) => prisma.question.update({ where: { id: x.id }, data: { sortOrder: idx } })));
  done();
  return { ok: true };
}

const SectionZ = z.object({
  id: z.string().optional(),
  roleKey: z.string().optional(), // required when creating
  titleEn: z.string().trim().min(1, "The section needs an English title.").max(120),
  titleAr: z.string().trim().max(120),
  timeLimitMin: z.coerce.number().min(0.5, "Time limit must be at least 30 seconds.").max(120, "Time limit can't exceed 120 minutes."),
  weightGroup: z.string().optional(),
});

/** Create a role's own section, or edit a section's title / time limit. */
export async function saveSection(raw: z.infer<typeof SectionZ>): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  const parsed = SectionZ.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid section." };
  const s = parsed.data;
  const timeLimitSec = Math.round(s.timeLimitMin * 60);

  if (s.id) {
    const before = await prisma.questionSection.update({
      where: { id: s.id },
      data: { titleEn: s.titleEn, titleAr: s.titleAr, timeLimitSec, updatedBy: admin.email },
    }).catch(() => null);
    if (!before) return { error: "Section not found." };
    await writeAudit({ actorEmail: admin.email, action: "EDIT_SECTION", target: `section:${before.key}`, after: { titleEn: s.titleEn, timeLimitSec } });
  } else {
    if (!s.roleKey) return { error: "Pick a role first." };
    const role = await prisma.role.findUnique({ where: { key: s.roleKey } });
    if (!role) return { error: "Role not found." };
    const key = `${s.roleKey}_sec_${Date.now().toString(36)}`;
    const created = await prisma.questionSection.create({
      data: {
        key,
        ownerRoleKey: s.roleKey,
        titleEn: s.titleEn,
        titleAr: s.titleAr,
        timeLimitSec,
        scored: true,
        weightGroup: s.weightGroup || "role_judgment",
        updatedBy: admin.email,
      },
    });
    const max = await prisma.roleSection.aggregate({ where: { roleKey: s.roleKey }, _max: { sortOrder: true } });
    await prisma.roleSection.create({ data: { roleKey: s.roleKey, sectionId: created.id, sortOrder: (max._max.sortOrder ?? -1) + 1 } });
    await writeAudit({ actorEmail: admin.email, action: "ADD_SECTION", target: `role:${s.roleKey}`, after: { section: key, titleEn: s.titleEn } });
  }
  done();
  return { ok: true };
}

/** Turn a section on/off for one role, and/or override its time limit there. */
export async function updateRoleSection(raw: { roleKey: string; sectionId: string; enabled?: boolean; timeLimitMin?: number | null }): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  if (raw.timeLimitMin != null && (raw.timeLimitMin < 0.5 || raw.timeLimitMin > 120)) return { error: "Time limit must be 0.5–120 minutes." };
  const link = await prisma.roleSection
    .update({
      where: { roleKey_sectionId: { roleKey: raw.roleKey, sectionId: raw.sectionId } },
      data: {
        ...(raw.enabled !== undefined ? { enabled: raw.enabled } : {}),
        ...(raw.timeLimitMin !== undefined ? { timeLimitSec: raw.timeLimitMin == null ? null : Math.round(raw.timeLimitMin * 60) } : {}),
      },
    })
    .catch(() => null);
  if (!link) return { error: "This section isn't part of the role." };
  await writeAudit({ actorEmail: admin.email, action: "UPDATE_ROLE_SECTION", target: `role:${raw.roleKey}`, after: raw });
  done();
  return { ok: true };
}

/** Move a section up/down in a role's test. */
export async function moveRoleSection(roleKey: string, sectionId: string, direction: "up" | "down"): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  const links = await prisma.roleSection.findMany({ where: { roleKey }, orderBy: { sortOrder: "asc" } });
  const i = links.findIndex((l) => l.sectionId === sectionId);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= links.length) return { ok: true };
  [links[i], links[j]] = [links[j], links[i]];
  await prisma.$transaction(
    links.map((l, idx) => prisma.roleSection.update({ where: { roleKey_sectionId: { roleKey, sectionId: l.sectionId } }, data: { sortOrder: idx } })),
  );
  done();
  return { ok: true };
}
