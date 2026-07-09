import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { isLocked, recordFailure, recordSuccess } from "@/lib/rateLimit";

/**
 * Recruiter auth (spec §3). Sign-in options — email+password (bcrypt vs the
 * shared recruiter hash) and Google SSO — gated by the allowlist OR the allowed
 * email domain (default makkook.ai): any address on an allowed domain signs in
 * and is auto-added to the allowlist on first login; other domains are added
 * individually via the Team page.
 */

export type RecruiterRole = "admin" | "recruiter";
export interface RecruiterCtx {
  email: string;
  role: RecruiterRole;
  name: string;
}

/**
 * Resolve the shared recruiter password hash. Prefer RECRUITER_PASSWORD_HASH_B64
 * (Base64 — immune to env `$`-expansion); fall back to the plain var. Next.js
 * expands `$VAR` in .env values, which silently corrupts a raw bcrypt hash — the
 * exact bug that made every login fail. Warn loudly if the value looks mangled.
 */
let warnedMangled = false;
function resolveRecruiterHash(): string {
  const b64 = process.env.RECRUITER_PASSWORD_HASH_B64;
  let hash = "";
  if (b64) {
    try {
      hash = Buffer.from(b64, "base64").toString("utf8").trim();
    } catch {
      hash = "";
    }
  } else {
    hash = process.env.RECRUITER_PASSWORD_HASH ?? "";
  }
  if (!hash && !warnedMangled) {
    warnedMangled = true;
    console.error(
      '[auth] No recruiter password hash configured — password login is DISABLED. ' +
        'Run `npm run hash "Makkook.assessment"` and paste the RECRUITER_PASSWORD_HASH_B64 line into .env.',
    );
  } else if (hash && !/^\$2[aby]\$/.test(hash) && !warnedMangled) {
    warnedMangled = true;
    console.error(
      "[auth] RECRUITER_PASSWORD_HASH looks mangled (bcrypt hashes start with $2a$/$2b$). " +
        "Next.js expands $ in .env values — use RECRUITER_PASSWORD_HASH_B64 (npm run hash) or escape each $ as \\$.",
    );
  }
  return hash;
}

function allowedDomains(): string[] {
  return (process.env.ALLOWED_EMAIL_DOMAINS ?? "makkook.ai")
    .split(",")
    .map((d) => d.trim().toLowerCase().replace(/^@/, ""))
    .filter(Boolean);
}

/**
 * Everyone on an allowed company domain (default @makkook.ai) is an admin — they
 * can manage the recruiter allowlist (Team page). Individually-added recruiters
 * from other domains keep their stored role unless explicitly promoted. This is
 * self-healing: existing domain rows stored as "recruiter" resolve to admin on
 * their next sign-in without a data migration.
 */
function isAdminEmail(email: string, storedRole?: string): boolean {
  if (storedRole === "admin") return true;
  const domain = email.toLowerCase().split("@")[1];
  return !!domain && allowedDomains().includes(domain);
}

/**
 * The single access gate: a row on the allowlist, or an allowed-domain address
 * (auto-added as 'recruiter' on first sign-in so it appears on the Team page).
 */
export async function findOrCreateAllowed(emailRaw: string) {
  const email = emailRaw.toLowerCase().trim();
  const existing = await prisma.recruiterAllowlist.findUnique({ where: { email } });
  if (existing) return existing;
  const domain = email.split("@")[1];
  if (domain && allowedDomains().includes(domain)) {
    return prisma.recruiterAllowlist.create({
      data: { email, role: "admin", addedByEmail: "domain-rule" },
    });
  }
  return null;
}

function clientIp(req: unknown): string {
  const headers = (req as { headers?: Record<string, string | string[] | undefined> } | undefined)?.headers ?? {};
  const xff = headers["x-forwarded-for"];
  const raw = Array.isArray(xff) ? xff[0] : xff;
  return (raw ?? "").split(",")[0]?.trim() || "local";
}

const providers: NextAuthOptions["providers"] = [];

// Option A — email + password (§3.1).
providers.push(
  Credentials({
    id: "password",
    name: "Email and password",
    credentials: { email: { label: "Email", type: "email" }, password: { label: "Password", type: "password" } },
    async authorize(creds, req) {
      const email = (creds?.email ?? "").toLowerCase().trim();
      const password = creds?.password ?? "";
      if (!email || !password) return null;
      const ip = clientIp(req);
      if (await isLocked(email, ip)) return null; // §3.5 lockout

      const rec = await findOrCreateAllowed(email);
      const hash = resolveRecruiterHash();
      const ok = !!rec && !!hash && (await bcrypt.compare(password, hash));
      if (!ok) {
        await recordFailure(email, ip);
        return null; // generic — never leak whether the email exists (§3.1)
      }
      await recordSuccess(email, ip);
      return { id: rec!.email, email: rec!.email, name: rec!.email };
    },
  }),
);

// Option B — Google SSO (§3.1), only if configured.
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    Google({ clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET }),
  );
}

// Dev-only email-only shim for fast local testing.
if (process.env.ENABLE_DEV_LOGIN === "true") {
  providers.push(
    Credentials({
      id: "dev-login",
      name: "Dev login",
      credentials: { email: { label: "Email", type: "email" } },
      async authorize(creds) {
        const email = (creds?.email ?? "").toLowerCase().trim();
        if (!email) return null;
        const rec = await findOrCreateAllowed(email);
        return rec ? { id: rec.email, email: rec.email, name: rec.email } : null;
      },
    }),
  );
}

export const authOptions: NextAuthOptions = {
  providers,
  session: { strategy: "jwt", maxAge: (Number(process.env.SESSION_TTL_DAYS) || 7) * 24 * 60 * 60 },
  pages: { signIn: "/recruiter/login" },
  callbacks: {
    // Single gate for every provider (defense in depth) + record the login.
    async signIn({ user, account }) {
      const email = user.email?.toLowerCase();
      if (!email) return false;
      const rec = await findOrCreateAllowed(email);
      if (!rec) return false;
      await prisma.recruiterAllowlist.update({
        where: { email: rec.email },
        data: { lastLoginAt: new Date(), authMethod: account?.provider === "google" ? "google" : "password" },
      });
      return true;
    },
    async jwt({ token }) {
      if (token.email) {
        const email = token.email.toLowerCase();
        const rec = await prisma.recruiterAllowlist.findUnique({ where: { email } });
        (token as { role?: string }).role = isAdminEmail(email, rec?.role) ? "admin" : rec?.role ?? "recruiter";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) (session.user as { role?: string }).role = (token as { role?: string }).role;
      return session;
    },
  },
};

/** Server-side recruiter context; null if not signed in / no longer allowlisted. */
export async function getRecruiter(): Promise<RecruiterCtx | null> {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email?.toLowerCase();
  if (!email) return null;
  const rec = await prisma.recruiterAllowlist.findUnique({ where: { email } });
  if (!rec) return null;
  const role: RecruiterRole = isAdminEmail(email, rec.role) ? "admin" : (rec.role as RecruiterRole);
  return { email: rec.email, role, name: session?.user?.name ?? rec.email };
}
