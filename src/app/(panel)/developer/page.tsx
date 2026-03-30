import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { getActiveHotelId } from "@/lib/auth/session";
import { getDeveloperDashboardData } from "@/lib/services/platform-service";

export default async function DeveloperDashboardPage() {
  const hotelId = await getActiveHotelId();
  const dashboard = await getDeveloperDashboardData(hotelId);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Platform Core"
        title="Global istatistikler"
        description="Rol, işletme, audit log ve rezervasyon sayıları tek panel çatısında toplanır."
      />
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">İşletme</p>
          <p className="mt-3 text-3xl font-semibold">{dashboard.systemStats.hotelCount}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">Kullanıcı</p>
          <p className="mt-3 text-3xl font-semibold">{dashboard.systemStats.userCount}</p>
        </Card>
        <Card>
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">Rezervasyon</p>
          <p className="mt-3 text-3xl font-semibold">{dashboard.systemStats.reservationCount}</p>
        </Card>
        <Card className="bg-[var(--color-ink)] text-white">
          <p className="text-xs uppercase tracking-[0.22em] text-white/60">Blokaj</p>
          <p className="mt-3 text-3xl font-semibold">{dashboard.systemStats.blockedWindowCount}</p>
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_1fr]">
        <Card>
          <h3 className="font-serif-display text-2xl">İşletme listesi</h3>
          <div className="mt-5 space-y-3">
            {dashboard.hotels.map((hotel) => (
              <div key={hotel.id} className="rounded-[1.5rem] bg-[var(--color-surface-low)] p-5">
                <p className="font-semibold">{hotel.name}</p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{hotel.location}</p>
                <p className="mt-3 text-xs uppercase tracking-[0.18em] text-[var(--color-primary)]">
                  {hotel.tagline}
                </p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h3 className="font-serif-display text-2xl">Canlı audit özeti</h3>
          <div className="mt-5 space-y-3">
            {dashboard.auditLogs.map((log) => (
              <div key={log.id} className="rounded-[1.5rem] bg-[var(--color-surface-low)] p-5">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{log.action}</p>
                  <StatusBadge
                    status={
                      log.severity === "critical"
                        ? "blocked"
                        : log.severity === "warning"
                          ? "hold"
                          : "confirmed"
                    }
                  />
                </div>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{log.message}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
