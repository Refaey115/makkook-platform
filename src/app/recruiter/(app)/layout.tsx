import Link from "next/link";
import { redirect } from "next/navigation";
import { getRecruiter } from "@/lib/auth";
import { Logo } from "@/components/brand/Logo";
import { SignOutButton } from "@/components/recruiter/SignOutButton";

export const dynamic = "force-dynamic";

// Guards every authenticated recruiter route (spec §7). /recruiter/login lives
// outside this group so it isn't guarded.
export default async function RecruiterLayout({ children }: { children: React.ReactNode }) {
  const recruiter = await getRecruiter();
  if (!recruiter) redirect("/recruiter/login");

  return (
    <div className="min-h-screen">
      <header className="border-b" style={{ borderColor: "var(--border)" }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <Link href="/recruiter/dashboard"><Logo size={28} /></Link>
          <nav className="flex items-center gap-5 text-sm">
            <Link href="/recruiter/dashboard" className="hover:underline">Dashboard</Link>
            <Link href="/recruiter/candidates" className="hover:underline">Candidates</Link>
            {recruiter.role === "admin" && (
              <>
                <Link href="/recruiter/admin/roles" className="hover:underline">Roles</Link>
                <Link href="/recruiter/admin/questions" className="hover:underline">Questions</Link>
                <Link href="/recruiter/admin/team" className="hover:underline">Team</Link>
              </>
            )}
            <span style={{ color: "var(--muted)" }}>{recruiter.email}</span>
            <SignOutButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8">{children}</main>
    </div>
  );
}
