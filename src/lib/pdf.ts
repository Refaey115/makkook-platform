import puppeteer from "puppeteer";
import { signPrintToken } from "@/lib/printToken";

// Server-side WYSIWYG PDF (spec §7.5): Puppeteer loads the styled print view and
// prints it. Works on a persistent server (Hetzner/Docker) — not serverless.
//
// Chromium resolution:
//   - Docker: system chromium via PUPPETEER_EXECUTABLE_PATH (set in the image).
//   - Local:  Puppeteer's bundled Chromium (default).

// The app renders its own print page over HTTP; navigate to it in-process.
const INTERNAL_BASE = process.env.PUPPETEER_BASE_URL ?? "http://127.0.0.1:3000";

export async function renderReportPdf(candidateId: string): Promise<Buffer> {
  const token = signPrintToken(candidateId);
  const url = `${INTERNAL_BASE}/print/report/${candidateId}?pt=${encodeURIComponent(token)}`;

  const browser = await puppeteer.launch({
    headless: true,
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || undefined,
    args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
  });
  try {
    const page = await browser.newPage();
    await page.goto(url, { waitUntil: "networkidle0", timeout: 30_000 });
    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: { top: "16mm", bottom: "16mm", left: "12mm", right: "12mm" },
    });
    return Buffer.from(pdf);
  } finally {
    await browser.close();
  }
}

/** Makkook_{lastname}_{role}_{yyyymmdd}.pdf (spec §7.5). */
export function pdfFilename(fullName: string, roleKey: string): string {
  const last = (fullName.trim().split(/\s+/).pop() || "candidate").replace(/[^A-Za-z0-9]/g, "");
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  return `Makkook_${last}_${roleKey}_${date}.pdf`;
}
