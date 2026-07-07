import { PageShell } from "@/components/ui/primitives";

export default function Contact() {
  return (
    <PageShell>
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-3 text-2xl font-semibold">Contact</h1>
        <p className="text-sm" style={{ color: "var(--muted)" }}>
          Questions or accommodation requests? Email{" "}
          <a className="text-brand underline" href="mailto:careers@makkook.com">careers@makkook.com</a>.
        </p>
      </div>
    </PageShell>
  );
}
