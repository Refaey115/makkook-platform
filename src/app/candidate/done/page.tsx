import { PageShell, Card } from "@/components/ui/primitives";

// Submission confirmation (spec §4.2) — no scores or feedback shown to candidates.
export default function Done() {
  return (
    <PageShell>
      <div className="mx-auto max-w-md">
        <Card>
          <h1 className="mb-2 text-2xl font-semibold">Assessment submitted</h1>
          <p style={{ color: "var(--muted)" }}>
            Thank you. Your assessment has been submitted. The Makkook team will contact you.
          </p>
        </Card>
      </div>
    </PageShell>
  );
}
