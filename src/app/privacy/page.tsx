import { PageShell } from "@/components/ui/primitives";

export default function Privacy() {
  return (
    <PageShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-3 text-2xl font-semibold">Privacy</h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Makkook collects your assessment responses and basic contact details solely to evaluate your
          application. Data is retained for up to 24 months and then anonymized. You may withdraw or
          request deletion at any time by contacting us.
        </p>
      </div>
    </PageShell>
  );
}
