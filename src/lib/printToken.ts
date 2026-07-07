import { createHmac, timingSafeEqual } from "node:crypto";

// Short-lived signed token so headless Chromium can load the styled print page
// without a recruiter session cookie. The PDF API route (which IS auth-guarded)
// mints it; the print page verifies it.

const TTL_MS = 60_000;

function secret(): string {
  return process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET ?? "dev-print-secret";
}

function sign(payload: string): string {
  return createHmac("sha256", secret()).update(payload).digest("hex");
}

export function signPrintToken(candidateId: string): string {
  const exp = Date.now() + TTL_MS;
  const payload = `${candidateId}.${exp}`;
  return `${payload}.${sign(payload)}`;
}

export function verifyPrintToken(token: string, candidateId: string): boolean {
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [id, expStr, mac] = parts;
  if (id !== candidateId) return false;
  if (!Number(expStr) || Number(expStr) < Date.now()) return false;
  const expected = sign(`${id}.${expStr}`);
  try {
    return timingSafeEqual(Buffer.from(mac, "hex"), Buffer.from(expected, "hex"));
  } catch {
    return false;
  }
}
