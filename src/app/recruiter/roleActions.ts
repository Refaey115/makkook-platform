"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { getRecruiter } from "@/lib/auth";
import { writeAudit } from "@/lib/audit";
import { loadScoringConfig } from "@/lib/config";
import { invalidateAssessments } from "@/lib/assessments";

// Admin → Roles (rename, show/hide, order, add). Errors are returned, not thrown,
// so the admin sees the real message in production.

type Result = { error: string } | { ok: true; key?: string };

async function requireAdmin() {
  const recruiter = await getRecruiter();
  return recruiter?.role === "admin" ? recruiter : null;
}

function refresh() {
  invalidateAssessments();
  revalidatePath("/recruiter/admin/roles");
  revalidatePath("/recruiter/admin/questions");
  revalidatePath("/candidate/role");
}

const DEFAULT_WEIGHTS = { logic: 0.3, communication: 0.3, role_judgment: 0.4 };

function slugify(label: string) {
  return label.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 40) || "role";
}

const CreateZ = z.object({
  label: z.string().trim().min(2, "Role name is too short.").max(60),
  copyFrom: z.string().optional(),
});

/** Add a role. Optionally copies another role's questions: shared sections are
 *  linked (same settings), the source's own sections are duplicated so the two
 *  roles can then be edited independently. */
export async function createRole(raw: z.infer<typeof CreateZ>): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  const parsed = CreateZ.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid role." };
  const { label, copyFrom } = parsed.data;

  if (await prisma.role.findFirst({ where: { label: { equals: label, mode: "insensitive" } } }))
    return { error: `A role called "${label}" already exists.` };

  const base = slugify(label);
  let key = base;
  for (let i = 2; await prisma.role.findUnique({ where: { key } }); i++) key = `${base}_${i}`;

  const source = copyFrom ? await prisma.role.findUnique({ where: { key: copyFrom } }) : null;
  if (copyFrom && !source) return { error: "The role to copy from no longer exists." };
  const weights =
    (source?.weights as Record<string, number> | null) ??
    (source ? loadScoringConfig().config.roles[source.key]?.weights : undefined) ??
    DEFAULT_WEIGHTS;
  const maxOrder = await prisma.role.aggregate({ _max: { sortOrder: true } });

  await prisma.$transaction(
    async (tx) => {
      await tx.role.create({
        data: { key, label, active: false, sortOrder: (maxOrder._max.sortOrder ?? 0) + 1, weights },
      });

      if (source) {
        const links = await tx.roleSection.findMany({
          where: { roleKey: source.key },
          include: { section: { include: { questions: true } } },
        });
        for (const link of links) {
          let sectionId = link.sectionId;
          if (link.section.ownerRoleKey) {
            const { id: _id, questions, updatedAt: _u, ...sec } = link.section;
            const copy = await tx.questionSection.create({
              data: { ...sec, meta: sec.meta ?? undefined, ownerRoleKey: key, updatedBy: admin.email },
            });
            sectionId = copy.id;
            if (questions.length)
              await tx.question.createMany({
                data: questions.map(({ id: _qid, updatedAt: _qu, sectionId: _s, ...q }) => ({
                  ...q,
                  itemKey: `${key}__${q.itemKey}`,
                  sectionId: copy.id,
                  options: q.options ?? [],
                  generator: q.generator ?? undefined,
                  gradingGuide: q.gradingGuide ?? undefined,
                  updatedBy: admin.email,
                })),
              });
          }
          await tx.roleSection.create({
            data: {
              roleKey: key,
              sectionId,
              sortOrder: link.sortOrder,
              enabled: link.enabled,
              timeLimitSec: link.timeLimitSec,
              excludedItemKeys: link.excludedItemKeys,
            },
          });
        }
      } else {
        // Start with the shared sections only.
        const shared = await tx.questionSection.findMany({ where: { ownerRoleKey: null } });
        const order = ["big_five", "logic", "communication"];
        shared.sort((a, b) => order.indexOf(a.key) - order.indexOf(b.key));
        await tx.roleSection.createMany({
          data: shared.map((s, i) => ({ roleKey: key, sectionId: s.id, sortOrder: i })),
        });
      }
    },
    { timeout: 60_000 },
  );

  await writeAudit({ actorEmail: admin.email, action: "CREATE_ROLE", target: `role:${key}`, after: { label, copyFrom: source?.key ?? null } });
  refresh();
  return { ok: true, key };
}

const UpdateZ = z.object({
  key: z.string(),
  label: z.string().trim().min(2, "Role name is too short.").max(60).optional(),
  active: z.boolean().optional(),
});

/** Rename and/or show/hide a role on the candidate role picker. */
export async function updateRole(raw: z.infer<typeof UpdateZ>): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  const parsed = UpdateZ.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid change." };
  const { key, label, active } = parsed.data;

  const before = await prisma.role.findUnique({ where: { key } });
  if (!before) return { error: "Role not found." };
  if (label && (await prisma.role.findFirst({ where: { key: { not: key }, label: { equals: label, mode: "insensitive" } } })))
    return { error: `A role called "${label}" already exists.` };
  if (active === true) {
    const enabledLinks = await prisma.roleSection.count({ where: { roleKey: key, enabled: true } });
    if (!enabledLinks) return { error: "This role has no questions yet — add some before showing it to candidates." };
  }

  await prisma.role.update({ where: { key }, data: { ...(label ? { label } : {}), ...(active !== undefined ? { active } : {}) } });
  await writeAudit({
    actorEmail: admin.email,
    action: "UPDATE_ROLE",
    target: `role:${key}`,
    before: { label: before.label, active: before.active },
    after: { label: label ?? before.label, active: active ?? before.active },
  });
  refresh();
  revalidatePath("/recruiter/candidates");
  return { ok: true };
}

/** Move a role one place up or down in the candidate role picker. */
export async function moveRole(key: string, direction: "up" | "down"): Promise<Result> {
  const admin = await requireAdmin();
  if (!admin) return { error: "Admins only." };
  const roles = await prisma.role.findMany({ orderBy: [{ sortOrder: "asc" }, { label: "asc" }] });
  const i = roles.findIndex((r) => r.key === key);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i < 0 || j < 0 || j >= roles.length) return { ok: true };
  [roles[i], roles[j]] = [roles[j], roles[i]];
  await prisma.$transaction(roles.map((r, idx) => prisma.role.update({ where: { key: r.key }, data: { sortOrder: idx } })));
  await writeAudit({ actorEmail: admin.email, action: "REORDER_ROLES", after: { order: roles.map((r) => r.key) } });
  refresh();
  return { ok: true };
}
