import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { isLocked, recordFailure, recordSuccess } from "@/lib/rateLimit";

/**
 * Recruiter auth (spec §3). Two coexisting sign-in options — email+password
 * (bcrypt vs RECRUITER_PASSWORD_HASH) and Google SSO — both gated by the same
 * allowlist (RecruiterAllowlist). Adapted from the IQ&EQ app's NextAuth setup;
 * adds bcrypt password + rate-limiting (neither existed there).
 */

export type RecruiterRole = "admin" | "recruiter";
export interface RecruiterCtx {
  email: string;
  role: RecruiterRole;
  name: string;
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

      const rec = await prisma.recruiterAllowlist.findUnique({ where: { email } });
      const hash = process.env.RECRUITER_PASSWORD_HASH ?? "";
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
        const rec = await prisma.recruiterAllowlist.findUnique({ where: { email } });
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
    // Single allowlist gate for every provider (defense in depth) + record login.
    async signIn({ user, account }) {
      const email = user.email?.toLowerCase();
      if (!email) return false;
      const rec = await prisma.recruiterAllowlist.findUnique({ where: { email } });
      if (!rec) return false;
      await prisma.recruiterAllowlist.update({
        where: { email },
        data: { lastLoginAt: new Date(), authMethod: account?.provider === "google" ? "google" : "password" },
      });
      return true;
    },
    async jwt({ token }) {
      if (token.email) {
        const rec = await prisma.recruiterAllowlist.findUnique({ where: { email: token.email.toLowerCase() } });
        (token as { role?: string }).role = rec?.role ?? "recruiter";
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) (session.user as { role?: string }).role = (token as { role?: string }).role;
      return session;
    },
  },
};

/** Server-side recruiter context; null if not signed in / not on the allowlist. */
export async function getRecruiter(): Promise<RecruiterCtx | null> {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email?.toLowerCase();
  if (!email) return null;
  const rec = await prisma.recruiterAllowlist.findUnique({ where: { email } });
  if (!rec) return null;
  return { email: rec.email, role: rec.role as RecruiterRole, name: session?.user?.name ?? rec.email };
}
