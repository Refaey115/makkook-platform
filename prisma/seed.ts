// Seed the initial recruiter allowlist (2 admins, §3.2), the 6 candidate roles
// (§4.1 from config/roles.yaml), and the strength/development sentence templates
// per (weight-group, band) (§6). Idempotent.

import { PrismaClient } from "@prisma/client";
import { loadRolesSeed } from "../src/lib/config";

const prisma = new PrismaClient();

const ADMINS = ["m.elrefaey@makkook.com", "hegab@makkook.ai"];

// Scored weight-groups across all role files (see content/CONTENT_GUIDE.md).
const GROUP_LABEL: Record<string, string> = {
  logic: "Logical Reasoning",
  numerical: "Numerical Reasoning",
  communication: "Communication",
  role_specific: "Role-Specific Judgment",
  role_judgment: "Professional Judgment",
};

// Interpretive sentence per (group, band) — CPS bands. Admin-editable in DB.
function templateText(group: string, band: string): string {
  const label = (GROUP_LABEL[group] ?? group).toLowerCase();
  switch (band) {
    case "Exceptional":
      return `Exceptional ${label} — handled the hardest items quickly and accurately.`;
    case "Strong":
      return `Strong ${label} — reliably above the bar for this role.`;
    case "Threshold":
      return `At the threshold on ${label} — usable, but verify depth in the interview.`;
    default:
      return `Below the bar on ${label} — probe this area directly in the interview.`;
  }
}

async function main() {
  // Allowlist admins.
  for (const email of ADMINS) {
    await prisma.recruiterAllowlist.upsert({
      where: { email },
      update: { role: "admin" },
      create: { email, role: "admin" },
    });
  }

  // Candidate roles.
  for (const r of loadRolesSeed()) {
    await prisma.role.upsert({
      where: { key: r.key },
      update: { label: r.label },
      create: { key: r.key, label: r.label, active: true },
    });
  }

  // Strength / development templates (replaces any old-band rows).
  await prisma.strengthTemplate.deleteMany();
  const bands = ["Exceptional", "Strong", "Threshold", "Below"];
  for (const group of Object.keys(GROUP_LABEL)) {
    for (const band of bands) {
      await prisma.strengthTemplate.create({
        data: { section: group, band, text: templateText(group, band) },
      });
    }
  }

  const base = process.env.APP_BASE_URL ?? "http://localhost:3000";
  console.log("\nSeed complete.");
  console.log(`  Allowlist admins : ${ADMINS.join(", ")} (+ any @makkook.ai via domain rule)`);
  console.log(`  Roles            : ${loadRolesSeed().map((r) => r.key).join(", ")}`);
  console.log(`  Candidate start  : ${base}/candidate/role`);
  console.log(`  Recruiter login  : ${base}/recruiter/login`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
