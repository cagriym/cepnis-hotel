import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { getActiveHotelId } from "@/lib/auth/session";
import { listReservations } from "@/lib/services/reservation-service";

export default async function CustomersPage() {
  const hotelId = await getActiveHotelId();
  const reservations = await listReservations(hotelId);
  const customers = Array.from(
    new Map(
      reservations.map((reservation) => [
        reservation.guestEmail,
        {
          name: reservation.guestName,
          email: reservation.guestEmail,
          phone: reservation.guestPhone,
          count: reservations.filter((item) => item.guestEmail === reservation.guestEmail).length,
        },
      ]),
    ).values(),
  );

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Customer Ledger"
        title="Müşteri kayıt ekranı"
        description="Rezervasyonlardan türetilen misafir kartları CRM görünümü oluşturur."
      />
      <div className="grid gap-4 xl:grid-cols-2">
        {customers.map((customer) => (
          <Card key={customer.email}>
            <p className="text-xl font-semibold">{customer.name}</p>
            <p className="mt-2 text-sm text-[var(--color-muted)]">{customer.email}</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{customer.phone}</p>
            <p className="mt-5 text-xs uppercase tracking-[0.2em] text-[var(--color-primary)]">
              {customer.count} rezervasyon kaydı
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
