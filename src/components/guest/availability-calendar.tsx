import type { AvailabilitySnapshot } from "@/lib/services/availability-service";
import { Card } from "@/components/ui/card";

export function AvailabilityCalendar({ snapshot }: { snapshot: AvailabilitySnapshot }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="grid grid-cols-[220px_repeat(10,minmax(0,1fr))] bg-[var(--color-surface-low)] text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
        <div className="px-6 py-4">Oda</div>
        {snapshot.days.map((day) => (
          <div key={day.key} className="px-3 py-4 text-center">
            {day.label}
          </div>
        ))}
      </div>
      {snapshot.rooms.map(({ room, unavailableKeys }) => (
        <div
          key={room.id}
          className="grid grid-cols-[220px_repeat(10,minmax(0,1fr))] items-center bg-white/90 px-0 py-3"
        >
          <div className="px-6">
            <p className="font-medium text-[var(--color-ink)]">{room.name}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">{room.type}</p>
          </div>
          {snapshot.days.map((day) => {
            const key = day.key.slice(0, 10);
            const isUnavailable = unavailableKeys.includes(key);
            return (
              <div key={`${room.id}-${day.key}`} className="px-3 py-2">
                <div
                  className={`h-11 rounded-xl ${
                    isUnavailable
                      ? "bg-[var(--color-ink)]/90 text-white"
                      : "bg-[var(--color-surface-low)] text-[var(--color-muted)]"
                  } flex items-center justify-center text-[11px] font-semibold uppercase tracking-[0.18em]`}
                >
                  {isUnavailable ? "Dolu" : "Açık"}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </Card>
  );
}
