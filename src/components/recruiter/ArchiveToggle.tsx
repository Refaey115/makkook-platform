"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { archiveCandidate, restoreCandidate } from "@/app/recruiter/actions";

/** Archive / Restore button for the candidate report page (admin only). */
export function ArchiveToggle({ candidateId, name, archived }: { candidateId: string; name: string; archived: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!archived && !confirm(`Archive ${name}? They will be hidden from lists. You can restore them later.`)) return;
        start(async () => {
          await (archived ? restoreCandidate(candidateId) : archiveCandidate(candidateId));
          router.refresh();
        });
      }}
      className="rounded-lg border px-4 py-2 text-sm font-medium disabled:opacity-50"
      style={{ borderColor: "var(--border)", color: archived ? "var(--fg)" : "#D0342C" }}
    >
      {archived ? "Restore" : "Archive"}
    </button>
  );
}
