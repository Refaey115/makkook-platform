import { prisma } from "@/lib/db";
import { contentVersion, loadAssessment, type Assessment } from "@/lib/content";
import { assembleAssessment, type QuestionRow, type SectionRow } from "@/lib/questionBank";

// DB-backed assessments. A role's live test is assembled from the question bank
// (cached until an admin edits it); each session is pinned to a frozen snapshot
// so past reports never change when questions are edited.

const g = globalThis as unknown as {
  __roleAssessments?: Map<string, Assessment>;
  __snapshots?: Map<string, Assessment>;
};
const roleCache = (g.__roleAssessments ??= new Map());
const snapshotCache = (g.__snapshots ??= new Map());

/** Call after any question-bank edit. */
export function invalidateAssessments() {
  roleCache.clear();
}

/** The current test for a role. Falls back to the JSON file if the role has no
 *  sections in the DB yet (before the first import). */
export async function loadRoleAssessment(roleKey: string): Promise<Assessment> {
  const cached = roleCache.get(roleKey);
  if (cached) return cached;
  const links = await prisma.roleSection.findMany({
    where: { roleKey },
    include: { section: { include: { questions: true } } },
  });
  let a: Assessment;
  if (links.length === 0) {
    try {
      a = loadAssessment(roleKey);
    } catch {
      a = { role_key: roleKey, languages: ["en", "ar"], default_language: "en", sections: [] };
    }
  } else {
    a = assembleAssessment(
      roleKey,
      links,
      links.map((l) => l.section as unknown as SectionRow),
      links.flatMap((l) => l.section.questions as unknown as QuestionRow[]),
    );
  }
  roleCache.set(roleKey, a);
  return a;
}

/** Store (once) the exact test a session is about to take; returns its version id. */
export async function saveSnapshot(a: Assessment): Promise<string> {
  const id = contentVersion(a);
  if (!snapshotCache.has(id)) {
    await prisma.assessmentSnapshot.createMany({
      data: [{ id, roleKey: a.role_key, content: a as unknown as object }],
      skipDuplicates: true,
    });
    snapshotCache.set(id, a);
  }
  return id;
}

/** The frozen test for a session's version (falls back to the role's JSON file
 *  for very old sessions that predate snapshots). */
export async function loadSnapshot(id: string, roleKey: string): Promise<Assessment> {
  const cached = snapshotCache.get(id);
  if (cached) return cached;
  const row = await prisma.assessmentSnapshot.findUnique({ where: { id } });
  const a = row ? (row.content as unknown as Assessment) : loadAssessment(roleKey);
  snapshotCache.set(id, a);
  return a;
}
