import { Logo } from "@/components/brand/Logo";
import { BAND_COLOR, type Band } from "@/lib/scoring/bands";

export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border p-6 ${className}`} style={{ borderColor: "var(--border)", background: "var(--card)" }}>
      {children}
    </div>
  );
}

/** Color-coded band label (spec §7.1): green/teal/amber/red. */
export function BandChip({ band }: { band: string }) {
  const color = BAND_COLOR[band as Band] ?? "var(--muted)";
  return (
    <span className="rounded-full px-2.5 py-0.5 text-xs font-semibold text-white" style={{ background: color }}>
      {band}
    </span>
  );
}

/** Centered page shell with the brand header. */
export function PageShell({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-5 py-8">
      <header className="mb-8 flex items-center justify-between">
        <Logo size={30} />
        {right}
      </header>
      {children}
    </main>
  );
}
