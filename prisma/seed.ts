// Seed the initial recruiter allowlist (2 admins, §3.2), the 6 default candidate
// roles (§4.1 from config/roles.yaml), and the strength/development sentence
// templates (§6). Idempotent.

import { PrismaClient } from "@prisma/client";
import { loadRolesSeed } from "../src/lib/config";

const prisma = new PrismaClient();

const ADMINS = ["m.elrefaey@makkook.com", "hegab@makkook.ai"];

const SECTION_LABEL: Record<string, string> = {
  logic: "Logical Reasoning",
  numerical: "Numerical Reasoning",
  role_knowledge: "Role Knowledge",
  communication: "Communication",
};

// Interpretive sentence per (section, band) — spec §6. Admin-editable later.
function templateText(section: string, band: string): string {
  const label = SECTION_LABEL[section] ?? section;
  switch (band) {
    case "Excellent":
      return `Outstanding ${label.toLowerCase()} — handled the hardest items quickly and accurately.`;
    case "Strong":
      return `Strong ${label.toLowerCase()} — reliable and above the expected level.`;
    case "Meets bar":
      return `Adequate ${label.toLowerCase()} — meets the bar; verify depth in interview.`;
    default:
      return `Below expected ${label.toLowerCase()} — probe this area in the interview.`;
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

  // Strength / development templates.
  const bands = ["Excellent", "Strong", "Meets bar", "Below bar"];
  for (const section of Object.keys(SECTION_LABEL)) {
    for (const band of bands) {
      await prisma.strengthTemplate.upsert({
        where: { section_band: { section, band } },
        update: { text: templateText(section, band) },
        create: { section, band, text: templateText(section, band) },
      });
    }
  }

  const base = process.env.APP_BASE_URL ?? "http://localhost:3000";
  console.log("\nSeed complete.");
  console.log(`  Allowlist admins : ${ADMINS.join(", ")}`);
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
