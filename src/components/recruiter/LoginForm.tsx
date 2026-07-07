"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export function LoginForm({
  googleEnabled,
  passwordEnabled,
  devLoginEnabled,
}: {
  googleEnabled: boolean;
  passwordEnabled: boolean;
  devLoginEnabled: boolean;
}) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(provider: "password" | "dev-login") {
    setBusy(true);
    setError("");
    const res = await signIn(provider, {
      email,
      ...(provider === "password" ? { password } : {}),
      redirect: false,
    });
    setBusy(false);
    if (res?.ok) router.push("/recruiter/dashboard");
    else setError("Sign-in failed. Check your email and password, or try again later.");
  }

  const input = "w-full rounded-lg border px-3 py-2.5 text-sm";
  const inputStyle = { borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" };

  return (
    <div className="space-y-4">
      {error && (
        <p className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "#D0342C", color: "#D0342C", background: "#fdecea" }}>
          {error}
        </p>
      )}

      {passwordEnabled && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void submit("password");
          }}
          className="space-y-3"
        >
          <input className={input} style={inputStyle} type="email" placeholder="you@makkook.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className={input} style={inputStyle} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit" disabled={busy} className="w-full rounded-lg bg-brand px-4 py-2.5 font-medium text-white disabled:opacity-50">
            Sign in
          </button>
        </form>
      )}

      {googleEnabled && (
        <>
          <div className="flex items-center gap-3 text-xs" style={{ color: "var(--muted)" }}>
            <span className="h-px flex-1" style={{ background: "var(--border)" }} /> or <span className="h-px flex-1" style={{ background: "var(--border)" }} />
          </div>
          <button
            onClick={() => signIn("google", { callbackUrl: "/recruiter/dashboard" })}
            className="w-full rounded-lg border px-4 py-2.5 font-medium"
            style={{ borderColor: "var(--border)" }}
          >
            Continue with Google
          </button>
        </>
      )}

      {devLoginEnabled && (
        <button onClick={() => void submit("dev-login")} disabled={busy} className="w-full text-xs underline disabled:opacity-50" style={{ color: "var(--muted)" }}>
          Dev login (email only) — {email || "enter an allowlisted email above"}
        </button>
      )}
    </div>
  );
}
