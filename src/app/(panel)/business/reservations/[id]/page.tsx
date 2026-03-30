import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { getReservationById } from "@/lib/services/reservation-service";
import { getRoomById } from "@/lib/services/room-service";
import { formatCurrency, formatDateRange } from "@/lib/utils/date";

export default async function ReservationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const reservation = await getReservationById(id);

  if (!reservation) {
    notFound();
  }

  const room = await getRoomById(reservation.roomId);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Reservation Detail"
        title={reservation.guestName}
        description="Detay ekranı, müşteri ve operasyon ekiplerinin aynı rezervasyon kaydını okuduğu durum görünümüdür."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-display text-2xl">Rezervasyon çekirdeği</h3>
            <StatusBadge status={reservation.status} />
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="bg-[var(--color-surface-low)]">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">Oda</p>
              <p className="mt-2 text-lg font-semibold">{room?.name}</p>
            </Card>
            <Card className="bg-[var(--color-surface-low)]">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">Tutar</p>
              <p className="mt-2 text-lg font-semibold">{formatCurrency(reservation.totalPrice, "TRY")}</p>
            </Card>
            <Card className="bg-[var(--color-surface-low)] md:col-span-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">Aralık</p>
              <p className="mt-2 text-lg font-semibold">{formatDateRange(reservation.checkIn, reservation.checkOut)}</p>
            </Card>
            <Card className="bg-[var(--color-surface-low)] md:col-span-2">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">Notlar</p>
              <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                {reservation.notes || "Ek not bulunmuyor."}
              </p>
            </Card>
          </div>
        </Card>
        <Card>
          <h3 className="font-serif-display text-2xl">İletişim</h3>
          <div className="mt-5 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">E-posta</p>
              <p className="mt-2 text-sm font-semibold">{reservation.guestEmail}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">Telefon</p>
              <p className="mt-2 text-sm font-semibold">{reservation.guestPhone}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--color-muted)]">Kaynak</p>
              <p className="mt-2 text-sm font-semibold">{reservation.source}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
