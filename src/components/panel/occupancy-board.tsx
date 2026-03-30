import { differenceInCalendarDays, startOfDay } from "date-fns";
import type { AvailabilityBlock, Reservation, Room } from "@/lib/types/domain";
import { formatShortDay, toDate } from "@/lib/utils/date";

export function OccupancyBoard({
  rooms,
  reservations,
  blocks,
}: {
  rooms: Room[];
  reservations: Reservation[];
  blocks: AvailabilityBlock[];
}) {
  const start = startOfDay(new Date("2026-03-30T00:00:00+03:00"));
  const days = Array.from({ length: 8 }, (_, index) => new Date(start.getTime() + index * 86400000));

  const items = rooms.slice(0, 6).map((room) => {
    const roomReservations = reservations.filter(
      (reservation) => reservation.roomId === room.id && reservation.status !== "cancelled",
    );
    const roomBlocks = blocks.filter((block) => block.roomId === room.id);
    return { room, roomReservations, roomBlocks };
  });

  return (
    <div className="overflow-hidden rounded-[22px] border border-[#e5e7eb] bg-white">
      <div className="grid grid-cols-[100px_repeat(8,minmax(0,1fr))] bg-[#f8fafc] text-sm">
        <div className="px-4 py-4 font-semibold text-[#111827]">Room</div>
        {days.map((day) => (
          <div key={day.toISOString()} className="border-l border-[#e5e7eb] px-3 py-4 text-center text-[#374151]">
            {formatShortDay(day)}
          </div>
        ))}
      </div>
      <div>
        {items.map(({ room, roomReservations, roomBlocks }) => (
          <div
            key={room.id}
            className="grid grid-cols-[100px_repeat(8,minmax(0,1fr))] border-t border-[#eef2f7] text-sm"
          >
            <div className="px-4 py-4 font-medium text-[#111827]">{room.name.replace("Harbor Deluxe ", "").replace("Cove Suite ", "").replace("Aurelian Loft ", "").replace("Crown Villa ", "")}</div>
            <div className="relative col-span-8 h-[58px]">
              <div className="absolute inset-0 grid grid-cols-8">
                {days.map((day) => (
                  <div key={`${room.id}-${day.toISOString()}`} className="border-l border-[#eef2f7]" />
                ))}
              </div>
              {roomReservations.map((reservation) => {
                const startOffset = Math.max(
                  0,
                  differenceInCalendarDays(startOfDay(toDate(reservation.checkIn)), start),
                );
                const endOffset = Math.min(
                  8,
                  differenceInCalendarDays(startOfDay(toDate(reservation.checkOut)), start),
                );
                const span = Math.max(1, endOffset - startOffset);
                const color =
                  reservation.status === "confirmed"
                    ? "bg-[#45b36b]"
                    : "bg-[#f4c542] text-[#3b2d00]";

                return (
                  <div
                    key={reservation.id}
                    className={`absolute top-3 flex h-8 items-center rounded-md px-3 text-xs font-medium text-white shadow-sm ${color}`}
                    style={{
                      left: `calc(${startOffset} * (100% / 8) + 6px)`,
                      width: `calc(${span} * (100% / 8) - 12px)`,
                    }}
                  >
                    {reservation.guestName}
                  </div>
                );
              })}
              {roomBlocks.map((block) => {
                const startOffset = Math.max(
                  0,
                  differenceInCalendarDays(startOfDay(toDate(block.startAt)), start),
                );
                const endOffset = Math.min(
                  8,
                  differenceInCalendarDays(startOfDay(toDate(block.endAt)), start),
                );
                const span = Math.max(1, endOffset - startOffset);

                return (
                  <div
                    key={block.id}
                    className="absolute top-3 flex h-8 items-center rounded-md bg-[#d9534f] px-3 text-xs font-medium text-white shadow-sm"
                    style={{
                      left: `calc(${startOffset} * (100% / 8) + 6px)`,
                      width: `calc(${span} * (100% / 8) - 12px)`,
                    }}
                  >
                    {block.type === "maintenance" ? "Blocked" : "Hold"}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
