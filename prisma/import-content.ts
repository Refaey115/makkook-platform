/**
 * Loads the question bank into the DB from content/assessments/*.json and makes
 * sure every role in config/roles.yaml exists. Idempotent and non-destructive:
 *  - roles: created if missing (admin renames / hiding are never overwritten)
 *  - shared sections (big_five, logic, communication): created once
 *  - a role's questions: imported only while that role has no sections linked,
 *    so admin edits made in the UI are never overwritten
 *  - a snapshot of every file version, so reports of sessions started before
 *    the DB bank existed keep resolving
 *
 *   npx tsx prisma/import-content.ts
 *
 * Runs on every container start (docker-entrypoint.sh) and from the seed.
 */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { loadRolesSeed } from "../src/lib/config";
import { contentVersion, type Assessment, type ContentSection } from "../src/lib/content";
import { itemToRow, sectionMeta, SHARED_SECTION_KEYS } from "../src/lib/questionBank";

const CONTENT_DIR = path.join(process.cwd(), "content", "assessments");

function readAssessments(): Assessment[] {
  return readdirSync(CONTENT_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort()
    .map((f) => JSON.parse(readFileSync(path.join(CONTENT_DIR, f), "utf8")) as Assessment);
}

function mostCommon(values: number[]): number {
  const counts = new Map<number, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0])[0][0];
}

const isShared = (key: string) => (SHARED_SECTION_KEYS as readonly string[]).includes(key);

export async function importContent(prisma: PrismaClient, log: (m: string) => void = console.log) {
  // 1. Roles from config/roles.yaml (create missing only).
  const seedRoles = loadRolesSeed();
  const existingRoles = new Set((await prisma.role.findMany({ select: { key: true } })).map((r) => r.key));
  for (const [i, r] of seedRoles.entries()) {
    if (existingRoles.has(r.key)) continue;
    await prisma.role.create({ data: { key: r.key, label: r.label, active: r.active ?? true, sortOrder: i } });
    existingRoles.add(r.key);
    log(`  role created: ${r.key}`);
  }

  const files = readAssessments();

  // 2. Snapshots of every file version (cheap; skips existing).
  await prisma.assessmentSnapshot.createMany({
    data: files.map((a) => ({ id: contentVersion(a), roleKey: a.role_key, content: a as unknown as object })),
    skipDuplicates: true,
  });

  // 3. Shared sections: union of their items across all files, largest set first.
  const sharedIds = new Map<string, string>();
  for (const key of SHARED_SECTION_KEYS) {
    const variants = files
      .map((a) => a.sections.find((s) => s.section_id === key))
      .filter((s): s is ContentSection => !!s)
      .sort((a, b) => b.items.length - a.items.length);
    const existing = await prisma.questionSection.findFirst({ where: { key, ownerRoleKey: null } });
    if (existing) {
      sharedIds.set(key, existing.id);
      continue;
    }
    if (!variants.length) continue;
    const first = variants[0];
    const items = new Map<string, ContentSection["items"][number]>();
    for (const v of variants) for (const it of v.items) if (!items.has(it.item_id)) items.set(it.item_id, it);
    const created = await prisma.questionSection.create({
      data: {
        key,
        ownerRoleKey: null,
        titleEn: first.title.en,
        titleAr: first.title.ar,
        timeLimitSec: mostCommon(variants.map((v) => v.time_limit_seconds)),
        scored: first.scored !== false,
        weightGroup: first.weight_group ?? null,
        meta: (sectionMeta(first) ?? undefined) as object | undefined,
        updatedBy: "import",
      },
    });
    await prisma.question.createMany({
      data: [...items.values()].map((it, i) => toCreate(created.id, it, i)),
      skipDuplicates: true,
    });
    sharedIds.set(key, created.id);
    log(`  shared section created: ${key} (${items.size} questions)`);
  }

  // 4. Each role's own sections + links — only for roles not yet linked.
  for (const a of files) {
    const roleKey = a.role_key;
    if (!existingRoles.has(roleKey)) {
      log(`  skipped ${roleKey}.json — no such role`);
      continue;
    }
    if ((await prisma.roleSection.count({ where: { roleKey } })) > 0) continue;

    await prisma.$transaction(async (tx) => {
      for (const [idx, s] of a.sections.entries()) {
        if (isShared(s.section_id) && sharedIds.has(s.section_id)) {
          const sectionId = sharedIds.get(s.section_id)!;
          const shared = await tx.questionSection.findUniqueOrThrow({
            where: { id: sectionId },
            include: { questions: { select: { itemKey: true } } },
          });
          const mine = new Set(s.items.map((it) => it.item_id));
          await tx.roleSection.create({
            data: {
              roleKey,
              sectionId,
              sortOrder: idx,
              timeLimitSec: s.time_limit_seconds === shared.timeLimitSec ? null : s.time_limit_seconds,
              excludedItemKeys: shared.questions.map((q) => q.itemKey).filter((k) => !mine.has(k)),
            },
          });
          continue;
        }
        const created = await tx.questionSection.create({
          data: {
            key: s.section_id,
            ownerRoleKey: roleKey,
            titleEn: s.title.en,
            titleAr: s.title.ar,
            timeLimitSec: s.time_limit_seconds,
            scored: s.scored !== false,
            weightGroup: s.weight_group ?? null,
            meta: (sectionMeta(s) ?? undefined) as object | undefined,
            updatedBy: "import",
          },
        });
        await tx.question.createMany({ data: s.items.map((it, i) => toCreate(created.id, it, i)) });
        await tx.roleSection.create({ data: { roleKey, sectionId: created.id, sortOrder: idx } });
      }
    }, { timeout: 60_000 });
    log(`  questions imported: ${roleKey}`);
  }
}

function toCreate(sectionId: string, item: ContentSection["items"][number], sortOrder: number) {
  const r = itemToRow(item, sortOrder);
  return {
    sectionId,
    itemKey: r.itemKey,
    type: r.type,
    promptEn: r.promptEn,
    promptAr: r.promptAr,
    options: r.options as unknown as object,
    domain: r.domain,
    generator: (r.generator ?? undefined) as object | undefined,
    gradingGuide: (r.gradingGuide ?? undefined) as object | undefined,
    maxScore: r.maxScore,
    sortOrder: r.sortOrder,
    enabled: true,
    updatedBy: "import",
  };
}

// Run directly: npx tsx prisma/import-content.ts
if (process.argv[1] && /import-content\.ts$/.test(process.argv[1])) {
  const prisma = new PrismaClient();
  console.log("→ Importing question bank…");
  importContent(prisma)
    .then(() => console.log("  question bank up to date."))
    .catch((e) => {
      console.error(e);
      process.exit(1);
    })
    .finally(() => prisma.$disconnect());
}
