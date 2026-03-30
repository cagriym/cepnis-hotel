import { RoomStatusForm } from "@/components/panel/action-forms";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { getActiveHotelId } from "@/lib/auth/session";
import { listRooms } from "@/lib/services/room-service";
import { formatCurrency } from "@/lib/utils/date";

export default async function BusinessRoomsPage() {
  const hotelId = await getActiveHotelId();
  const rooms = await listRooms(hotelId);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Room Inventory"
        title="Oda yönetimi"
        description="Durum değişikliği, fiyat ve kapasite bilgileri panelden yönetilir."
      />
      <div className="grid gap-6 xl:grid-cols-2">
        {rooms.map((room) => (
          <Card key={room.id} className="space-y-5">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-serif-display text-2xl">{room.name}</h3>
                <p className="mt-2 text-sm text-[var(--color-muted)]">{room.summary}</p>
              </div>
              <StatusBadge status={room.status === "active" ? "active" : room.status} />
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              <Card className="bg-[var(--color-surface-low)]">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">Fiyat</p>
                <p className="mt-2 font-semibold">{formatCurrency(room.basePrice, "TRY")}</p>
              </Card>
              <Card className="bg-[var(--color-surface-low)]">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">Kapasite</p>
                <p className="mt-2 font-semibold">{room.capacity} misafir</p>
              </Card>
              <Card className="bg-[var(--color-surface-low)]">
                <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">Alan</p>
                <p className="mt-2 font-semibold">{room.areaSqm} m2</p>
              </Card>
            </div>
            <RoomStatusForm roomId={room.id} currentStatus={room.status} />
          </Card>
        ))}
      </div>
    </div>
  );
}
