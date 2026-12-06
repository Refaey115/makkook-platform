-- Trigram search for "name contains" candidate filtering.
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- DropIndex
DROP INDEX "Candidate_roleKey_idx";

-- AlterTable
ALTER TABLE "Candidate" ADD COLUMN     "archivedAt" TIMESTAMP(3),
ADD COLUMN     "archivedBy" TEXT,
ADD COLUMN     "latestBand" TEXT,
ADD COLUMN     "latestComposite" INTEGER,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'started',
ADD COLUMN     "submittedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "Response" ADD COLUMN     "answerText" TEXT,
ADD COLUMN     "gradedAt" TIMESTAMP(3),
ADD COLUMN     "gradedBy" TEXT,
ADD COLUMN     "manualScore" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "Role" ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "weights" JSONB;

-- CreateTable
CREATE TABLE "QuestionSection" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "ownerRoleKey" TEXT,
    "titleEn" TEXT NOT NULL,
    "titleAr" TEXT NOT NULL,
    "timeLimitSec" INTEGER NOT NULL,
    "scored" BOOLEAN NOT NULL DEFAULT true,
    "weightGroup" TEXT,
    "meta" JSONB,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,

    CONSTRAINT "QuestionSection_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoleSection" (
    "roleKey" TEXT NOT NULL,
    "sectionId" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "timeLimitSec" INTEGER,
    "excludedItemKeys" TEXT[] DEFAULT ARRAY[]::TEXT[],

    CONSTRAINT "RoleSection_pkey" PRIMARY KEY ("roleKey","sectionId")
);

-- CreateTable
CREATE TABLE "Question" (
    "id" TEXT NOT NULL,
    "sectionId" TEXT NOT NULL,
    "itemKey" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "promptEn" TEXT NOT NULL,
    "promptAr" TEXT NOT NULL,
    "options" JSONB NOT NULL DEFAULT '[]',
    "domain" TEXT,
    "generator" JSONB,
    "gradingGuide" JSONB,
    "maxScore" INTEGER,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "updatedBy" TEXT,

    CONSTRAINT "Question_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AssessmentSnapshot" (
    "id" TEXT NOT NULL,
    "roleKey" TEXT NOT NULL,
    "content" JSONB NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AssessmentSnapshot_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "QuestionSection_ownerRoleKey_idx" ON "QuestionSection"("ownerRoleKey");

-- CreateIndex
CREATE INDEX "RoleSection_sectionId_idx" ON "RoleSection"("sectionId");

-- CreateIndex
CREATE UNIQUE INDEX "Question_itemKey_key" ON "Question"("itemKey");

-- CreateIndex
CREATE INDEX "Question_sectionId_sortOrder_idx" ON "Question"("sectionId", "sortOrder");

-- CreateIndex
CREATE INDEX "Candidate_roleKey_createdAt_idx" ON "Candidate"("roleKey", "createdAt");

-- CreateIndex
CREATE INDEX "Candidate_archived_createdAt_idx" ON "Candidate"("archived", "createdAt");

-- CreateIndex
CREATE INDEX "Candidate_fullName_trgm_idx" ON "Candidate" USING GIN ("fullName" gin_trgm_ops);

-- CreateIndex
CREATE INDEX "Candidate_email_trgm_idx" ON "Candidate" USING GIN ("email" gin_trgm_ops);

-- AddForeignKey
ALTER TABLE "QuestionSection" ADD CONSTRAINT "QuestionSection_ownerRoleKey_fkey" FOREIGN KEY ("ownerRoleKey") REFERENCES "Role"("key") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoleSection" ADD CONSTRAINT "RoleSection_roleKey_fkey" FOREIGN KEY ("roleKey") REFERENCES "Role"("key") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoleSection" ADD CONSTRAINT "RoleSection_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "QuestionSection"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Question" ADD CONSTRAINT "Question_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "QuestionSection"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Backfill the candidate summary from each candidate's latest session / report.
UPDATE "Candidate" c SET "status" = s."status", "submittedAt" = s."submittedAt"
FROM (
  SELECT DISTINCT ON ("candidateId") "candidateId", "status", "submittedAt"
  FROM "Session" ORDER BY "candidateId", "startedAt" DESC
) s
WHERE s."candidateId" = c."id";

UPDATE "Candidate" c SET "latestComposite" = r."composite", "latestBand" = r."compositeBand"
FROM (
  SELECT DISTINCT ON ("candidateId") "candidateId", "composite", "compositeBand"
  FROM "Report" ORDER BY "candidateId", "generatedAt" DESC
) r
WHERE r."candidateId" = c."id";
