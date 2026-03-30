import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getActiveHotelId } from "@/lib/auth/session";
import { getDeveloperDashboardData } from "@/lib/services/platform-service";

export default async function DeveloperBusinessesPage() {
  const hotelId = await getActiveHotelId();
  const dashboard = await getDeveloperDashboardData(hotelId);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Business Management"
        title="İşletme yönetimi"
        description="Multi-tenant işletme kümesi ve marka ayarları aynı platform katmanından izlenir."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        {dashboard.hotels.map((hotel) => (
          <Card key={hotel.id}>
            <h3 className="font-serif-display text-2xl">{hotel.name}</h3>
            <p className="mt-3 text-sm text-[var(--color-muted)]">{hotel.description}</p>
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              <Card className="bg-[var(--color-surface-low)]">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">Konum</p>
                <p className="mt-2 font-semibold">{hotel.location}</p>
              </Card>
              <Card className="bg-[var(--color-surface-low)]">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                  Min stay
                </p>
                <p className="mt-2 font-semibold">{hotel.minStayHours} saat</p>
              </Card>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
