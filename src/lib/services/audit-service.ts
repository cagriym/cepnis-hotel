import { createId, getDemoDb } from "@/lib/data/demo-db";
import type { AuditLog } from "@/lib/types/domain";

export async function listAuditLogs(hotelId?: string): Promise<AuditLog[]> {
  const db = getDemoDb();
  return db.auditLogs
    .filter((item) => (hotelId ? item.hotelId === hotelId : true))
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt));
}

export async function appendAuditLog(
  input: Omit<AuditLog, "id" | "createdAt"> & { createdAt?: string },
) {
  const db = getDemoDb();
  db.auditLogs.unshift({
    ...input,
    id: createId("log"),
    createdAt: input.createdAt ?? new Date().toISOString(),
  });
}
