import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { getActiveHotelId } from "@/lib/auth/session";
import { listReservations } from "@/lib/services/reservation-service";
import { listRooms } from "@/lib/services/room-service";
import { formatCurrency, formatDateRange } from "@/lib/utils/date";

export default async function BusinessReservationsPage() {
  const hotelId = await getActiveHotelId();
  const [reservations, rooms] = await Promise.all([listReservations(hotelId), listRooms(hotelId)]);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Reservations"
        title="Rezervasyon listesi"
        description="Guest ve panel kaynaklı tüm kayıtlar ortak tabloya düşer."
        action={<ButtonLink href="/business/reservations/new">Manuel rezervasyon</ButtonLink>}
      />
      <Card className="overflow-hidden p-0">
        <table className="w-full text-left">
          <thead className="bg-[var(--color-surface-low)] text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">
            <tr>
              <th className="px-6 py-4">Misafir</th>
              <th className="px-6 py-4">Oda</th>
              <th className="px-6 py-4">Tarih aralığı</th>
              <th className="px-6 py-4">Kaynak</th>
              <th className="px-6 py-4">Durum</th>
              <th className="px-6 py-4 text-right">Tutar</th>
            </tr>
          </thead>
          <tbody>
            {reservations.map((reservation) => {
              const room = rooms.find((item) => item.id === reservation.roomId);
              return (
                <tr key={reservation.id} className="border-t border-stone-200/70">
                  <td className="px-6 py-5">
                    <Link href={`/business/reservations/${reservation.id}`} className="font-semibold">
                      {reservation.guestName}
                    </Link>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">{reservation.guestEmail}</p>
                  </td>
                  <td className="px-6 py-5 text-sm text-[var(--color-muted)]">{room?.name}</td>
                  <td className="px-6 py-5 text-sm text-[var(--color-muted)]">
                    {formatDateRange(reservation.checkIn, reservation.checkOut)}
                  </td>
                  <td className="px-6 py-5 text-sm text-[var(--color-muted)]">{reservation.source}</td>
                  <td className="px-6 py-5">
                    <StatusBadge status={reservation.status} />
                  </td>
                  <td className="px-6 py-5 text-right text-sm font-semibold">
                    {formatCurrency(reservation.totalPrice, "TRY")}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
