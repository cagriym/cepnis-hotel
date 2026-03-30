import type { AvailabilityBlock, Reservation, ReservationConflict, Room } from "@/lib/types/domain";
import { toDate } from "@/lib/utils/date";

export function rangesOverlap(
  candidateStart: string | Date,
  candidateEnd: string | Date,
  existingStart: string | Date,
  existingEnd: string | Date,
): boolean {
  return toDate(candidateStart) < toDate(existingEnd) && toDate(candidateEnd) > toDate(existingStart);
}

export function assertChronological(startAt: string, endAt: string) {
  if (toDate(startAt) >= toDate(endAt)) {
    throw new Error("Check-in tarihi check-out tarihinden once olmalidir.");
  }
}

export function findReservationConflicts(params: {
  hotelId: string;
  roomId: string;
  startAt: string;
  endAt: string;
  rooms: Room[];
  reservations: Reservation[];
  availabilityBlocks: AvailabilityBlock[];
  excludeReservationId?: string;
}): ReservationConflict[] {
  const room = params.rooms.find((item) => item.id === params.roomId);
  if (!room) {
    return [];
  }

  const reservationConflicts = params.reservations
    .filter(
      (item) =>
        item.hotelId === params.hotelId &&
        item.roomId === params.roomId &&
        item.status !== "cancelled" &&
        item.id !== params.excludeReservationId &&
        rangesOverlap(params.startAt, params.endAt, item.checkIn, item.checkOut),
    )
    .map<ReservationConflict>((item) => ({
      source: "reservation",
      roomId: item.roomId,
      roomName: room.name,
      startAt: item.checkIn,
      endAt: item.checkOut,
      reason: `${item.guestName} icin ${item.status} rezervasyon`,
    }));

  const availabilityConflicts = params.availabilityBlocks
    .filter(
      (item) =>
        item.hotelId === params.hotelId &&
        item.roomId === params.roomId &&
        rangesOverlap(params.startAt, params.endAt, item.startAt, item.endAt),
    )
    .map<ReservationConflict>((item) => ({
      source: "availability",
      roomId: item.roomId,
      roomName: room.name,
      startAt: item.startAt,
      endAt: item.endAt,
      reason: item.reason,
    }));

  return [...reservationConflicts, ...availabilityConflicts];
}
