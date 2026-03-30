import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";
import { getHotel } from "@/lib/services/platform-service";
import { getReservationById } from "@/lib/services/reservation-service";
import { getRoomById } from "@/lib/services/room-service";
import { formatCurrency, formatDateRange } from "@/lib/utils/date";

export default async function ReservationStatusPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const reservation = await getReservationById(id);

  if (!reservation) {
    notFound();
  }

  const [room, hotel] = await Promise.all([
    getRoomById(reservation.roomId),
    getHotel(reservation.hotelId),
  ]);

  return (
    <main className="mx-auto max-w-4xl px-4 py-16 lg:px-8">
      <Card className="rounded-[2rem] p-8">
        <p className="text-xs uppercase tracking-[0.28em] text-[var(--color-primary)]">
          Rezervasyon durumu
        </p>
        <div className="mt-4 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="font-serif-display text-4xl">{reservation.guestName}</h1>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              Talebiniz alındı. Panel tarafında aynı kayıt işletme ekibinin rezervasyon listesi ve
              takvim görünümünde görünür.
            </p>
          </div>
          <StatusBadge status={reservation.status} />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Card className="bg-[var(--color-surface-low)]">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">Oda</p>
            <p className="mt-3 text-xl font-semibold">{room?.name}</p>
            <p className="mt-2 text-sm text-[var(--color-muted)]">{room?.summary}</p>
          </Card>
          <Card className="bg-[var(--color-surface-low)]">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
              Konaklama
            </p>
            <p className="mt-3 text-xl font-semibold">
              {formatDateRange(reservation.checkIn, reservation.checkOut)}
            </p>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Tahmini tutar: {formatCurrency(reservation.totalPrice, hotel.currency)}
            </p>
          </Card>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <Card className="bg-[var(--color-ink)] text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-white/60">Kaynak</p>
            <p className="mt-3 text-lg font-semibold">{reservation.source}</p>
          </Card>
          <Card className="bg-[var(--color-surface-low)]">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">
              İletişim
            </p>
            <p className="mt-3 text-sm font-semibold">{reservation.guestEmail}</p>
            <p className="mt-1 text-sm text-[var(--color-muted)]">{reservation.guestPhone}</p>
          </Card>
          <Card className="bg-[var(--color-surface-low)]">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">Not</p>
            <p className="mt-3 text-sm text-[var(--color-muted)]">
              {reservation.notes || "Ek not bırakılmadı."}
            </p>
          </Card>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" className="flex-1 justify-center">
            Ana sayfaya dön
          </ButtonLink>
          <ButtonLink
            href="/business/reservations"
            variant="secondary"
            className="flex-1 justify-center"
          >
            İşletme panelinde görüntüle
          </ButtonLink>
        </div>
      </Card>
    </main>
  );
}
