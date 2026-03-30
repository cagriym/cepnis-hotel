import { AvailabilityBlockForm } from "@/components/panel/action-forms";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/status-badge";
import { getActiveHotelId } from "@/lib/auth/session";
import { listAvailabilityBlocks } from "@/lib/services/availability-service";
import { listRooms } from "@/lib/services/room-service";
import { formatDateRange } from "@/lib/utils/date";

export default async function AvailabilityManagementPage() {
  const hotelId = await getActiveHotelId();
  const [rooms, blocks] = await Promise.all([listRooms(hotelId), listAvailabilityBlocks(hotelId)]);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="Availability"
        title="Blokaj ve müsaitlik yönetimi"
        description="Bakım, hold ve özel kapatma kayıtları rezervasyonlarla aynı doğrulama mekanizmasına bağlanır."
      />
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <AvailabilityBlockForm rooms={rooms} />
        </Card>
        <Card>
          <h3 className="font-serif-display text-2xl">Mevcut blokajlar</h3>
          <div className="mt-5 space-y-3">
            {blocks.map((block) => {
              const room = rooms.find((item) => item.id === block.roomId);
              return (
                <div key={block.id} className="rounded-[1.5rem] bg-[var(--color-surface-low)] p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold">{room?.name}</p>
                      <p className="mt-2 text-sm text-[var(--color-muted)]">{block.reason}</p>
                      <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                        {formatDateRange(block.startAt, block.endAt)}
                      </p>
                    </div>
                    <StatusBadge status={block.type === "maintenance" ? "maintenance" : block.type} />
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
