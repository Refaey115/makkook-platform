// Verifies the Puppeteer WYSIWYG PDF path (spec §7.5): loads the token-guarded
// print page, screenshots it (for a visual), and renders it to a PDF.
//   Requires the dev server running on :3000.  npx tsx scripts/pdf-test.ts

import puppeteer from "puppeteer";
import { writeFileSync, mkdirSync } from "node:fs";
import { prisma } from "../src/lib/db";
import { signPrintToken } from "../src/lib/printToken";

async function main() {
  const report = await prisma.report.findFirst({ orderBy: { generatedAt: "desc" } });
  if (!report) throw new Error("no report — run scripts/e2e-drive.ts first");
  const base = process.env.PUPPETEER_BASE_URL ?? "http://127.0.0.1:3000";
  const url = `${base}/print/report/${report.candidateId}?pt=${encodeURIComponent(signPrintToken(report.candidateId))}`;

  mkdirSync("./shots", { recursive: true });
  const browser = await puppeteer.launch({
    headless: true,
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setViewport({ width: 900, height: 1200, deviceScaleFactor: 2 });
  const resp = await page.goto(url, { waitUntil: "networkidle0", timeout: 30_000 });
  console.log("print page status:", resp?.status());
  await page.screenshot({ path: "./shots/report.png", fullPage: true });
  const pdf = await page.pdf({ format: "A4", printBackground: true, margin: { top: "16mm", bottom: "16mm", left: "12mm", right: "12mm" } });
  writeFileSync("./shots/report.pdf", Buffer.from(pdf));
  await browser.close();
  console.log(`pdf ${pdf.length} bytes, magic ${Buffer.from(pdf.subarray(0, 5)).toString()}`);
  await prisma.$disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
