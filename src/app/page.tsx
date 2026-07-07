import Link from "next/link";
import { Logo } from "@/components/brand/Logo";

// Shared landing (spec §2): two entry points, no marketing copy — internal tool.
export default function Landing() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 py-12">
      <Logo size={44} />
      <h1 className="mt-8 text-center text-2xl font-semibold tracking-tight">Makkook Assessment</h1>
      <p className="mb-8 mt-2 text-center text-sm" style={{ color: "var(--muted)" }}>
        Choose how you&apos;d like to continue.
      </p>

      <div className="grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/candidate/role"
          className="rounded-2xl bg-brand px-6 py-8 text-center text-lg font-semibold text-white transition-transform hover:scale-[1.01]"
        >
          I&apos;m a candidate
          <span className="mt-1 block text-sm font-normal opacity-90">Take your assessment</span>
        </Link>
        <Link
          href="/recruiter/login"
          className="rounded-2xl border px-6 py-8 text-center text-lg font-semibold transition-transform hover:scale-[1.01]"
          style={{ borderColor: "var(--border)", background: "var(--card)" }}
        >
          I&apos;m a recruiter
          <span className="mt-1 block text-sm font-normal" style={{ color: "var(--muted)" }}>
            Invite, review &amp; decide
          </span>
        </Link>
      </div>

      <footer className="mt-12 flex gap-6 text-sm" style={{ color: "var(--muted)" }}>
        <Link href="/privacy" className="hover:underline">Privacy</Link>
        <Link href="/contact" className="hover:underline">Contact</Link>
      </footer>
    </main>
  );
}
