import { createId, getDemoDb } from "@/lib/data/demo-db";
import type {
  AvailabilityBlock,
  AvailabilityType,
  Reservation,
  SessionUser,
} from "@/lib/types/domain";
import { appendAuditLog } from "@/lib/services/audit-service";
import { enumerateDateKeys, getNextDays } from "@/lib/utils/date";
import { assertChronological, findReservationConflicts } from "@/lib/utils/overlap";

export interface AvailabilitySnapshot {
  days: Array<{ key: string; label: string }>;
  rooms: Array<{ room: import("@/lib/types/domain").Room; unavailableKeys: string[] }>;
}

export async function listAvailabilityBlocks(hotelId: string): Promise<AvailabilityBlock[]> {
  const db = getDemoDb();
  return db.availabilityBlocks
    .filter((item) => item.hotelId === hotelId)
    .sort((left, right) => left.startAt.localeCompare(right.startAt));
}

export async function createAvailabilityBlock(input: {
  hotelId: string;
  roomId: string;
  startAt: string;
  endAt: string;
  type: AvailabilityType;
  reason: string;
  actor: SessionUser;
}) {
  assertChronological(input.startAt, input.endAt);
  const db = getDemoDb();
  const conflicts = findReservationConflicts({
    hotelId: input.hotelId,
    roomId: input.roomId,
    startAt: input.startAt,
    endAt: input.endAt,
    rooms: db.rooms,
    reservations: db.reservations,
    availabilityBlocks: db.availabilityBlocks,
  });

  if (conflicts.length > 0) {
    const firstConflict = conflicts[0];
    throw new Error(
      `${firstConflict.roomName} icin secilen aralik dolu: ${firstConflict.reason}.`,
    );
  }

  const block: AvailabilityBlock = {
    id: createId("blk"),
    hotelId: input.hotelId,
    roomId: input.roomId,
    startAt: input.startAt,
    endAt: input.endAt,
    type: input.type,
    reason: input.reason,
    createdAt: new Date().toISOString(),
    createdBy: input.actor.id,
  };

  db.availabilityBlocks.unshift(block);

  await appendAuditLog({
    hotelId: input.hotelId,
    actorId: input.actor.id,
    actorName: input.actor.name,
    actorRole: input.actor.role,
    entityType: "availability",
    entityId: block.id,
    action: "create",
    message: `${block.reason} nedeniyle yeni blokaj tanimlandi.`,
    severity: block.type === "maintenance" ? "warning" : "info",
    metadata: {
      roomId: block.roomId,
      startAt: block.startAt,
      endAt: block.endAt,
    },
  });

  return block;
}

export async function getAvailabilitySnapshot(
  hotelId: string,
  days = 10,
): Promise<AvailabilitySnapshot> {
  const db = getDemoDb();
  const rooms = db.rooms.filter((room) => room.hotelId === hotelId);
  const reservations = db.reservations.filter((reservation) => reservation.hotelId === hotelId);
  const blocks = db.availabilityBlocks.filter((block) => block.hotelId === hotelId);
  const daysList = getNextDays(days, new Date("2026-03-30T09:00:00+03:00"));

  return {
    days: daysList.map((date) => ({
      key: date.toISOString(),
      label: date.toLocaleDateString("tr-TR", {
        weekday: "short",
        day: "2-digit",
        month: "short",
      }),
    })),
    rooms: rooms.map((room) => {
      const busyKeys = new Set<string>();
      reservations
        .filter((reservation) => reservation.roomId === room.id && reservation.status !== "cancelled")
        .forEach((reservation) => {
          enumerateDateKeys(reservation.checkIn, reservation.checkOut).forEach((key) => busyKeys.add(key));
        });
      blocks
        .filter((block) => block.roomId === room.id)
        .forEach((block) => {
          enumerateDateKeys(block.startAt, block.endAt).forEach((key) => busyKeys.add(key));
        });

      return {
        room,
        unavailableKeys: Array.from(busyKeys),
      };
    }),
  };
}

export async function getPublicUnavailableDates(hotelId: string) {
  const db = getDemoDb();
  const rooms = db.rooms.filter((room) => room.hotelId === hotelId);
  const reservations = db.reservations.filter((reservation) => reservation.hotelId === hotelId);
  const blocks = db.availabilityBlocks.filter((block) => block.hotelId === hotelId);

  return rooms.map((room) => {
    const reservationsForRoom = reservations.filter(
      (reservation) => reservation.roomId === room.id && reservation.status !== "cancelled",
    );
    const blocksForRoom = blocks.filter((block) => block.roomId === room.id);

    return {
      roomId: room.id,
      roomName: room.name,
      dates: [
        ...reservationsForRoom.flatMap((reservation: Reservation) =>
          enumerateDateKeys(reservation.checkIn, reservation.checkOut),
        ),
        ...blocksForRoom.flatMap((block) => enumerateDateKeys(block.startAt, block.endAt)),
      ],
    };
  });
}
