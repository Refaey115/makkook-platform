"use client";

import { useState, useTransition } from "react";
import { addAllowlist, removeAllowlist, setAllowlistRole } from "@/app/recruiter/actions";

export interface TeamRow {
  email: string;
  role: string;
  addedByEmail: string | null;
  lastLoginAt: string | null;
}

export function TeamManager({ rows, selfEmail }: { rows: TeamRow[]; selfEmail: string }) {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("recruiter");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setError("");
          start(async () => {
            try {
              await addAllowlist(email, role);
              setEmail("");
            } catch (err) {
              setError((err as Error)?.message ?? "Failed to add.");
            }
          });
        }}
        className="flex flex-wrap items-end gap-3"
      >
        <label className="text-sm">Email
          <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required placeholder="new@makkook.com"
            className="mt-1 block rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" }} />
        </label>
        <label className="text-sm">Role
          <select value={role} onChange={(e) => setRole(e.target.value)}
            className="mt-1 block rounded-lg border px-3 py-2 text-sm" style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" }}>
            <option value="recruiter">recruiter</option>
            <option value="admin">admin</option>
          </select>
        </label>
        <button type="submit" disabled={pending} className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white disabled:opacity-50">Add</button>
      </form>
      {error && <p className="text-sm" style={{ color: "#D0342C" }}>{error}</p>}

      <div className="overflow-hidden rounded-2xl border" style={{ borderColor: "var(--border)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left" style={{ color: "var(--muted)" }}>
              <th className="px-4 py-3 font-medium">Email</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Added by</th>
              <th className="px-4 py-3 font-medium">Last login</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.email} className="border-t" style={{ borderColor: "var(--border)" }}>
                <td className="px-4 py-3">{r.email}</td>
                <td className="px-4 py-3">
                  {r.email === selfEmail ? (
                    r.role
                  ) : (
                    <select
                      value={r.role}
                      disabled={pending}
                      aria-label={`Access level for ${r.email}`}
                      onChange={(e) => {
                        const next = e.target.value;
                        start(async () => {
                          setError("");
                          const res = await setAllowlistRole(r.email, next);
                          if (res?.error) setError(res.error);
                        });
                      }}
                      className="rounded-lg border px-2 py-1 text-sm"
                      style={{ borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" }}
                    >
                      <option value="recruiter">recruiter</option>
                      <option value="admin">admin</option>
                    </select>
                  )}
                </td>
                <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{r.addedByEmail ?? "seed"}</td>
                <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{r.lastLoginAt ? r.lastLoginAt.slice(0, 10) : "—"}</td>
                <td className="px-4 py-3 text-right">
                  {r.email !== selfEmail && (
                    <button onClick={() => start(async () => { await removeAllowlist(r.email); })} disabled={pending} className="text-sm hover:underline" style={{ color: "#D0342C" }}>
                      Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
