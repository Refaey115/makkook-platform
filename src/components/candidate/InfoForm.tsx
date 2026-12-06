"use client";

import { useState, useTransition } from "react";
import { startAssessment } from "@/app/candidate/actions";

// The About-you step (after role pick + consent, before the assessment):
// contact details + background the recruiters see on the report.

const EDUCATION = ["High school", "Diploma", "Bachelor's", "Master's", "PhD", "Other"] as const;
const EXPERIENCE = ["No experience", "Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "10+ years"] as const;
const EMPLOYMENT = ["Employed full-time", "Employed part-time", "Freelancer", "Student", "Unemployed", "Other"] as const;

const inputCls = "w-full rounded-lg border px-3 py-2.5 text-sm";
const inputStyle = { borderColor: "var(--border)", background: "var(--bg)", color: "var(--fg)" } as const;

function Field({ label, children, half = false }: { label: string; children: React.ReactNode; half?: boolean }) {
  return (
    <label className={`block text-sm font-medium ${half ? "" : "sm:col-span-2"}`}>
      {label}
      <div className="mt-1">{children}</div>
    </label>
  );
}

export function InfoForm({ roleKey }: { roleKey: string }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    educationLevel: "",
    fieldOfStudy: "",
    yearsExperience: "",
    employmentStatus: "",
    jobTitle: "",
    area: "",
  });
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError("");
        // Best-effort fullscreen (CPS spec §2) — must happen on a user gesture.
        document.documentElement.requestFullscreen?.().catch(() => {});
        start(async () => {
          try {
            const res = await startAssessment({
              roleKey,
              fullName: form.fullName,
              email: form.email,
              phone: form.phone,
              age: Number(form.age),
              educationLevel: form.educationLevel as (typeof EDUCATION)[number],
              fieldOfStudy: form.fieldOfStudy,
              yearsExperience: form.yearsExperience as (typeof EXPERIENCE)[number],
              employmentStatus: form.employmentStatus as (typeof EMPLOYMENT)[number],
              jobTitle: form.jobTitle,
              area: form.area,
            });
            if (res?.error) setError(res.error);
          } catch (err) {
            if ((err as { digest?: string })?.digest?.startsWith?.("NEXT_REDIRECT")) throw err;
            setError((err as Error)?.message ?? "Something went wrong. Please check your details and try again.");
          }
        });
      }}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2"
    >
      {error && (
        <p className="rounded-lg border px-3 py-2 text-sm sm:col-span-2" style={{ borderColor: "#D0342C", color: "#D0342C", background: "#fdecea" }}>
          {error}
        </p>
      )}

      <Field label="Full name">
        <input className={inputCls} style={inputStyle} value={form.fullName} onChange={set("fullName")} required />
      </Field>
      <Field label="Email" half>
        <input className={inputCls} style={inputStyle} type="email" value={form.email} onChange={set("email")} required />
      </Field>
      <Field label="Phone" half>
        <input className={inputCls} style={inputStyle} value={form.phone} onChange={set("phone")} placeholder="Optional" />
      </Field>

      <Field label="Age" half>
        <input className={inputCls} style={inputStyle} type="number" min={16} max={80} value={form.age} onChange={set("age")} required />
      </Field>
      <Field label="City / area you live in" half>
        <input className={inputCls} style={inputStyle} value={form.area} onChange={set("area")} placeholder="e.g. Nasr City, Cairo" required />
      </Field>

      <Field label="Education level" half>
        <select className={inputCls} style={inputStyle} value={form.educationLevel} onChange={set("educationLevel")} required>
          <option value="" disabled>Select…</option>
          {EDUCATION.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Field of study" half>
        <input className={inputCls} style={inputStyle} value={form.fieldOfStudy} onChange={set("fieldOfStudy")} placeholder="Optional — e.g. Accounting" />
      </Field>

      <Field label="Years of experience" half>
        <select className={inputCls} style={inputStyle} value={form.yearsExperience} onChange={set("yearsExperience")} required>
          <option value="" disabled>Select…</option>
          {EXPERIENCE.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </Field>
      <Field label="Employment status" half>
        <select className={inputCls} style={inputStyle} value={form.employmentStatus} onChange={set("employmentStatus")} required>
          <option value="" disabled>Select…</option>
          {EMPLOYMENT.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </Field>

      <Field label="Current or most recent job title">
        <input className={inputCls} style={inputStyle} value={form.jobTitle} onChange={set("jobTitle")} placeholder="Optional — e.g. Office Manager" />
      </Field>

      <div className="sm:col-span-2">
        <button type="submit" disabled={pending} className="w-full rounded-lg bg-brand px-4 py-2.5 font-medium text-white disabled:opacity-50">
          {pending ? "Starting…" : "Start assessment"}
        </button>
      </div>
    </form>
  );
}
