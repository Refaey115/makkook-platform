import { prisma } from "@/lib/db";

/** Append an audit-log row (spec §10, §7.6). All admin/recruiter mutations write here. */
export async function writeAudit(entry: {
  actorEmail: string;
  action: string;
  target?: string;
  before?: unknown;
  after?: unknown;
}) {
  await prisma.auditLog.create({
    data: {
      actorEmail: entry.actorEmail,
      action: entry.action,
      target: entry.target,
      before: entry.before as object | undefined,
      after: entry.after as object | undefined,
    },
  });
}
