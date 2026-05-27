import { prisma } from "@/lib/db/prisma";
import { mapAudit } from "../mappers";
import type { AuditLog } from "../types";

export async function listAuditLogs(): Promise<AuditLog[]> {
  const rows = await prisma.auditoria.findMany({
    orderBy: { timestamp: "desc" },
    take: 20,
  });
  return rows.map(mapAudit);
}
