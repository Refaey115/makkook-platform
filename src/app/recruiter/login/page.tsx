import { redirect } from "next/navigation";
import { getRecruiter } from "@/lib/auth";
import { loadFeatures } from "@/lib/config";
import { LoginForm } from "@/components/recruiter/LoginForm";
import { Logo } from "@/components/brand/Logo";

export const dynamic = "force-dynamic";

export default async function RecruiterLogin() {
  if (await getRecruiter()) redirect("/recruiter/dashboard");
  const features = loadFeatures();
  const googleEnabled = features.google_sso && !!process.env.GOOGLE_CLIENT_ID && !!process.env.GOOGLE_CLIENT_SECRET;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-12">
      <div className="mb-8 flex justify-center">
        <Logo size={36} />
      </div>
      <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--card)" }}>
        <h1 className="mb-1 text-xl font-semibold">Recruiter sign in</h1>
        <p className="mb-5 text-sm" style={{ color: "var(--muted)" }}>
          Access is limited to allowlisted Makkook recruiters.
        </p>
        <LoginForm
          googleEnabled={googleEnabled}
          passwordEnabled={features.password_login}
          devLoginEnabled={process.env.ENABLE_DEV_LOGIN === "true"}
        />
      </div>
    </main>
  );
}
