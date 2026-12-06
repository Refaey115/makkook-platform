"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { createRole, moveRole, updateRole } from "@/app/recruiter/roleActions";

export interface RoleRow {
  key: string;
  label: string;
  active: boolean;
  candidates: number;
  questions: number;
}

const inputCls = "rounded-lg border px-3 py-2 text-sm";
const inputStyle = { borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" };

export function RolesManager({ roles }: { roles: RoleRow[] }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [label, setLabel] = useState("");
  const [copyFrom, setCopyFrom] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  const run = (fn: () => Promise<{ error: string } | { ok: true; key?: string }>, after?: () => void) =>
    start(async () => {
      setError("");
      const res = await fn();
      if ("error" in res) setError(res.error);
      else {
        after?.();
        router.refresh();
      }
    });

  return (
    <div className="space-y-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(() => createRole({ label, copyFrom: copyFrom || undefined }), () => {
            setLabel("");
            setCopyFrom("");
          });
        }}
        className="flex flex-wrap items-end gap-3 rounded-2xl border p-4"
        style={{ borderColor: "var(--border)" }}
      >
        <label className="text-sm">New role name
          <input value={label} onChange={(e) => setLabel(e.target.value)} required placeholder="e.g. Pre-Sales Engineer" className={`mt-1 block w-64 ${inputCls}`} style={inputStyle} />
        </label>
        <label className="text-sm">Start with questions from
          <select value={copyFrom} onChange={(e) => setCopyFrom(e.target.value)} className={`mt-1 block ${inputCls}`} style={inputStyle}>
            <option value="">Shared questions only (work style, logic, communication)</option>
            {roles.map((r) => (
              <option key={r.key} value={r.key}>Copy of {r.label}</option>
            ))}
          </select>
        </label>
        <button type="submit" disabled={pending} className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white disabled:opacity-50">Add role</button>
      </form>
      {error && <p className="text-sm" style={{ color: "#D0342C" }}>{error}</p>}

      <div className="overflow-x-auto rounded-2xl border" style={{ borderColor: "var(--border)" }}>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left" style={{ color: "var(--muted)" }}>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Shown to candidates</th>
              <th className="px-4 py-3 font-medium">Questions</th>
              <th className="px-4 py-3 font-medium">Candidates</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {roles.map((r, i) => (
              <tr key={r.key} className="border-t" style={{ borderColor: "var(--border)" }}>
                <td className="whitespace-nowrap px-4 py-3">
                  <button type="button" aria-label={`Move ${r.label} up`} disabled={pending || i === 0} onClick={() => run(() => moveRole(r.key, "up"))} className="px-1 disabled:opacity-30">↑</button>
                  <button type="button" aria-label={`Move ${r.label} down`} disabled={pending || i === roles.length - 1} onClick={() => run(() => moveRole(r.key, "down"))} className="px-1 disabled:opacity-30">↓</button>
                </td>
                <td className="px-4 py-3">
                  {editing === r.key ? (
                    <form
                      className="flex items-center gap-2"
                      onSubmit={(e) => {
                        e.preventDefault();
                        run(() => updateRole({ key: r.key, label: draft }), () => setEditing(null));
                      }}
                    >
                      <input value={draft} onChange={(e) => setDraft(e.target.value)} autoFocus className={inputCls} style={inputStyle} />
                      <button type="submit" disabled={pending} className="font-medium text-brand hover:underline">Save</button>
                      <button type="button" onClick={() => setEditing(null)} className="hover:underline" style={{ color: "var(--muted)" }}>Cancel</button>
                    </form>
                  ) : (
                    <div>
                      <span className="font-medium">{r.label}</span>
                      <button type="button" onClick={() => { setEditing(r.key); setDraft(r.label); }} className="ml-3 text-xs hover:underline" style={{ color: "var(--muted)" }}>Rename</button>
                    </div>
                  )}
                </td>
                <td className="px-4 py-3">
                  <label className="inline-flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={r.active}
                      disabled={pending}
                      onChange={(e) => run(() => updateRole({ key: r.key, active: e.target.checked }))}
                    />
                    <span style={{ color: r.active ? "var(--fg)" : "var(--muted)" }}>{r.active ? "Shown" : "Hidden"}</span>
                  </label>
                </td>
                <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{r.questions}</td>
                <td className="px-4 py-3" style={{ color: "var(--muted)" }}>{r.candidates}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <Link href={`/recruiter/admin/questions?role=${r.key}`} className="font-medium text-brand hover:underline">Edit questions →</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
