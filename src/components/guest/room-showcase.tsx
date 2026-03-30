"use client";

import { useBookingStore } from "@/lib/store/booking-store";
import type { Room } from "@/lib/types/domain";
import { formatCurrency } from "@/lib/utils/date";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/status-badge";

export function RoomShowcase({ rooms, currency }: { rooms: Room[]; currency: string }) {
  const draft = useBookingStore();

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {rooms.map((room) => (
        <Card key={room.id} className="overflow-hidden p-0">
          <div className={`h-52 bg-gradient-to-br ${room.accent} p-6 text-stone-900`}>
            <div className="flex justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] opacity-70">{room.type}</p>
                <h3 className="mt-4 font-serif-display text-3xl">{room.name}</h3>
              </div>
              <StatusBadge status={room.status === "active" ? "active" : room.status} />
            </div>
          </div>
          <div className="space-y-5 p-6">
            <p className="text-sm leading-7 text-[var(--color-muted)]">{room.summary}</p>
            <div className="flex flex-wrap gap-2">
              {room.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-full bg-[var(--color-surface-low)] px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[var(--color-muted)]"
                >
                  {feature}
                </span>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--color-muted)]">gecelik</p>
                <p className="mt-1 text-xl font-semibold text-[var(--color-ink)]">
                  {formatCurrency(room.basePrice, currency)}
                </p>
              </div>
              <Button
                type="button"
                onClick={() => draft.setDraft({ roomId: room.id })}
                variant={draft.roomId === room.id ? "primary" : "secondary"}
              >
                {draft.roomId === room.id ? "Seçildi" : "Bu Odayı Seç"}
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
