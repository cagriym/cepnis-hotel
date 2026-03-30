import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { listAuditLogs } from "@/lib/services/audit-service";

export default async function DeveloperLogsPage() {
  const logs = await listAuditLogs();

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Audit Logs"
        title="Loglar ve güvenlik akışı"
        description="Sistem ayarları, login hareketleri, rezervasyon ve blokaj aksiyonları denetlenebilir."
      />
      <div className="space-y-4">
        {logs.map((log) => (
          <Card key={log.id}>
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-primary)]">
                  {log.entityType} / {log.action}
                </p>
                <p className="mt-3 text-lg font-semibold">{log.message}</p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  {log.actorName} - {log.createdAt}
                </p>
              </div>
              <p className="rounded-full bg-[var(--color-surface-low)] px-4 py-2 text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                {log.severity}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
