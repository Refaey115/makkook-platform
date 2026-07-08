// Screenshots: landing, role picker, a CPS runner stage (EN + AR/RTL), and the
// latest report (via the token-guarded print view).
//   Requires the dev server on :3000.  npx tsx scripts/shots.ts

import puppeteer from "puppeteer";
import { mkdirSync } from "node:fs";
import { prisma } from "../src/lib/db";
import { loadAssessment, resolveGenerated, contentVersion } from "../src/lib/content";
import { signPrintToken } from "../src/lib/printToken";

const BASE = "http://127.0.0.1:3000";

async function main() {
  // A fresh admin session parked on the first CPS stage (section index 4).
  const a = loadAssessment("admin");
  const now = Date.now();
  const cpsIdx = a.sections.findIndex((s) => s.weight_group === "role_specific");
  const c = await prisma.candidate.create({
    data: { fullName: "Shot Runner", email: `shots-${now}@example.com`, roleKey: "admin", consent: { acceptedAt: new Date().toISOString() } },
  });
  const s = await prisma.session.create({
    data: {
      candidateId: c.id,
      contentVersion: contentVersion(a),
      currentSection: cpsIdx,
      telemetry: {
        generated: resolveGenerated(a),
        events: { tab_switch_count: 0, focus_loss_events: 0, paste_events: 0, answer_change_before_submit: 0 },
        sections: [{ index: cpsIdx, servedAt: now, deadline: now + 120_000 }],
      } as unknown as object,
    },
  });

  mkdirSync("./shots", { recursive: true });
  const browser = await puppeteer.launch({ headless: true, args: ["--no-sandbox", "--disable-setuid-sandbox"] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1100, height: 950, deviceScaleFactor: 2 });

  await page.goto(`${BASE}/`, { waitUntil: "networkidle0" });
  await page.screenshot({ path: "./shots/landing.png", fullPage: true });
  console.log("saved landing");

  await page.goto(`${BASE}/candidate/role`, { waitUntil: "networkidle0" });
  await page.screenshot({ path: "./shots/role.png", fullPage: true });
  console.log("saved role");

  await page.goto(`${BASE}/candidate/session/${s.id}`, { waitUntil: "networkidle0" });
  await page.screenshot({ path: "./shots/runner-cps-en.png", fullPage: true });
  console.log("saved runner-cps-en");

  // Switch to Arabic (RTL) and re-shoot.
  await page.evaluate(() => {
    const btns = [...document.querySelectorAll("button")];
    (btns.find((b) => b.textContent?.trim() === "ع") as HTMLButtonElement | undefined)?.click();
  });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: "./shots/runner-cps-ar.png", fullPage: true });
  console.log("saved runner-cps-ar");

  // Latest report via the print view.
  const report = await prisma.report.findFirst({ orderBy: { generatedAt: "desc" } });
  if (report) {
    const url = `${BASE}/print/report/${report.candidateId}?pt=${encodeURIComponent(signPrintToken(report.candidateId))}`;
    await page.goto(url, { waitUntil: "networkidle0" });
    await page.screenshot({ path: "./shots/report.png", fullPage: true });
    console.log("saved report");
  }

  await browser.close();
  await prisma.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
