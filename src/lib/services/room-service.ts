import { getDemoDb } from "@/lib/data/demo-db";
import type { ReservationStatus, Room, RoomStatus } from "@/lib/types/domain";

export async function listRooms(hotelId: string): Promise<Room[]> {
  const db = getDemoDb();
  return db.rooms.filter((room) => room.hotelId === hotelId);
}

export async function getRoomById(roomId: string): Promise<Room | null> {
  const db = getDemoDb();
  return db.rooms.find((room) => room.id === roomId) ?? null;
}

export async function updateRoomStatus(roomId: string, status: RoomStatus) {
  const db = getDemoDb();
  const room = db.rooms.find((item) => item.id === roomId);
  if (!room) {
    throw new Error("Oda bulunamadi.");
  }

  room.status = status;
  return room;
}

export async function getRoomOperationalStats(hotelId: string) {
  const db = getDemoDb();
  const rooms = db.rooms.filter((room) => room.hotelId === hotelId);
  const activeReservations = db.reservations.filter(
    (reservation) =>
      reservation.hotelId === hotelId &&
      (reservation.status === "confirmed" || reservation.status === "pending"),
  );

  const roomStatusMap = rooms.reduce<Record<RoomStatus, number>>(
    (acc, room) => {
      acc[room.status] += 1;
      return acc;
    },
    { active: 0, maintenance: 0, hidden: 0 },
  );

  const reservationStatusMap = activeReservations.reduce<Record<ReservationStatus, number>>(
    (acc, reservation) => {
      acc[reservation.status] += 1;
      return acc;
    },
    { pending: 0, confirmed: 0, cancelled: 0 },
  );

  return {
    totalRooms: rooms.length,
    roomStatusMap,
    reservationStatusMap,
  };
}
