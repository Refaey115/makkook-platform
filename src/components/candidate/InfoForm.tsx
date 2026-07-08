"use client";

import { useState, useTransition } from "react";
import { startAssessment } from "@/app/candidate/actions";

export function InfoForm({ roleKey }: { roleKey: string }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  const input = "w-full rounded-lg border px-3 py-2.5 text-sm";
  const inputStyle = { borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError("");
        // Best-effort fullscreen (CPS spec §2) — must happen on a user gesture.
        document.documentElement.requestFullscreen?.().catch(() => {});
        start(async () => {
          try {
            await startAssessment({ roleKey, fullName, email, phone });
            // startAssessment redirects on success; reaching here without a
            // redirect means it threw (handled below).
          } catch (err) {
            if ((err as { digest?: string })?.digest?.startsWith?.("NEXT_REDIRECT")) throw err;
            setError((err as Error)?.message ?? "Something went wrong. Please try again.");
          }
        });
      }}
      className="space-y-3"
    >
      {error && (
        <p className="rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "#D0342C", color: "#D0342C", background: "#fdecea" }}>
          {error}
        </p>
      )}
      <label className="block text-sm font-medium">Full name
        <input className={`mt-1 ${input}`} style={inputStyle} value={fullName} onChange={(e) => setFullName(e.target.value)} required />
      </label>
      <label className="block text-sm font-medium">Email
        <input className={`mt-1 ${input}`} style={inputStyle} type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      </label>
      <label className="block text-sm font-medium">Phone
        <input className={`mt-1 ${input}`} style={inputStyle} value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Optional" />
      </label>
      <button type="submit" disabled={pending} className="w-full rounded-lg bg-brand px-4 py-2.5 font-medium text-white disabled:opacity-50">
        {pending ? "Starting…" : "Start assessment"}
      </button>
    </form>
  );
}
