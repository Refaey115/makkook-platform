// Screenshots key candidate/recruiter screens for visual verification.
//   Requires the dev server on :3000.  npx tsx scripts/shots.ts

import puppeteer from "puppeteer";
import { mkdirSync } from "node:fs";
import { prisma } from "../src/lib/db";
import { loadAssessment, contentVersion } from "../src/lib/content";

async function main() {
  // A fresh started session to view the runner.
  const a = loadAssessment("ai_engineer");
  const now = Date.now();
  const c = await prisma.candidate.create({ data: { fullName: "Test Runner", email: "runner@example.com", roleKey: "ai_engineer", consent: { acceptedAt: new Date().toISOString() } } });
  const s = await prisma.session.create({
    data: {
      candidateId: c.id,
      contentVersion: contentVersion(a),
      currentSection: 0,
      telemetry: { events: { tab_switch_count: 0, focus_loss_events: 0, paste_events: 0, answer_change_before_submit: 0 }, sections: [{ index: 0, servedAt: now, deadline: now + 600_000 }] },
    },
  });

  mkdirSync("./shots", { recursive: true });
  const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox", "--disable-setuid-sandbox"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1000, height: 900, deviceScaleFactor: 2 });
  const pages: [string, string][] = [
    ["landing", "http://127.0.0.1:3000/"],
    ["role", "http://127.0.0.1:3000/candidate/role"],
    ["login", "http://127.0.0.1:3000/recruiter/login"],
    ["runner", `http://127.0.0.1:3000/candidate/session/${s.id}`],
  ];
  for (const [name, url] of pages) {
    await page.goto(url, { waitUntil: "networkidle0", timeout: 30_000 });
    await page.screenshot({ path: `./shots/${name}.png`, fullPage: true });
    console.log("saved", name);
  }
  await browser.close();
  await prisma.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
