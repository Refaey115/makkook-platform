import { prisma } from "@/lib/db";

// Login rate-limiting / lockout (spec §3.5): 5 failed attempts per email+IP =
// 15-minute lockout. DB-backed so it survives restarts.

const MAX_ATTEMPTS = 5;
const LOCKOUT_MINUTES = 15;

const keyFor = (email: string, ip: string) => `${email}|${ip}`;

export async function isLocked(email: string, ip: string): Promise<boolean> {
  const row = await prisma.loginAttempt.findUnique({ where: { key: keyFor(email, ip) } });
  return !!row?.lockedUntil && row.lockedUntil > new Date();
}

export async function recordFailure(email: string, ip: string): Promise<void> {
  const key = keyFor(email, ip);
  const row = await prisma.loginAttempt.upsert({
    where: { key },
    update: { count: { increment: 1 } },
    create: { key, count: 1 },
  });
  if (row.count >= MAX_ATTEMPTS) {
    await prisma.loginAttempt.update({
      where: { key },
      data: { lockedUntil: new Date(Date.now() + LOCKOUT_MINUTES * 60_000), count: 0 },
    });
  }
}

export async function recordSuccess(email: string, ip: string): Promise<void> {
  await prisma.loginAttempt.deleteMany({ where: { key: keyFor(email, ip) } });
}
