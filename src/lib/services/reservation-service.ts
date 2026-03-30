import { createId, getDemoDb } from "@/lib/data/demo-db";
import type {
  Reservation,
  ReservationSource,
  ReservationStatus,
  SessionUser,
} from "@/lib/types/domain";
import { appendAuditLog } from "@/lib/services/audit-service";
import { getRoomById } from "@/lib/services/room-service";
import { nightsBetween } from "@/lib/utils/date";
import { assertChronological, findReservationConflicts } from "@/lib/utils/overlap";

export async function listReservations(hotelId: string): Promise<Reservation[]> {
  const db = getDemoDb();
  return db.reservations
    .filter((item) => item.hotelId === hotelId)
    .sort((left, right) => left.checkIn.localeCompare(right.checkIn));
}

export async function getReservationById(reservationId: string): Promise<Reservation | null> {
  const db = getDemoDb();
  return db.reservations.find((item) => item.id === reservationId) ?? null;
}

function createReservationTotal(basePrice: number, checkIn: string, checkOut: string) {
  return basePrice * nightsBetween(checkIn, checkOut);
}

async function createReservation(input: {
  hotelId: string;
  roomId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes: string;
  adults: number;
  children: number;
  checkIn: string;
  checkOut: string;
  status: ReservationStatus;
  source: ReservationSource;
  createdBy: string;
  actor?: SessionUser;
}) {
  assertChronological(input.checkIn, input.checkOut);
  const db = getDemoDb();
  const room = await getRoomById(input.roomId);

  if (!room) {
    throw new Error("Secilen oda bulunamadi.");
  }

  if (room.status !== "active") {
    throw new Error("Secilen oda rezervasyona acik degil.");
  }

  const conflicts = findReservationConflicts({
    hotelId: input.hotelId,
    roomId: input.roomId,
    startAt: input.checkIn,
    endAt: input.checkOut,
    rooms: db.rooms,
    reservations: db.reservations,
    availabilityBlocks: db.availabilityBlocks,
  });

  if (conflicts.length > 0) {
    const firstConflict = conflicts[0];
    throw new Error(
      `${room.name} icin secilen aralik musait degil. Cakisan kayit: ${firstConflict.reason}.`,
    );
  }

  const reservation: Reservation = {
    id: createId("res"),
    hotelId: input.hotelId,
    roomId: input.roomId,
    guestName: input.guestName,
    guestEmail: input.guestEmail,
    guestPhone: input.guestPhone,
    notes: input.notes,
    adults: input.adults,
    children: input.children,
    checkIn: input.checkIn,
    checkOut: input.checkOut,
    status: input.status,
    source: input.source,
    totalPrice: createReservationTotal(room.basePrice, input.checkIn, input.checkOut),
    createdAt: new Date().toISOString(),
    createdBy: input.createdBy,
  };

  db.reservations.unshift(reservation);

  await appendAuditLog({
    hotelId: input.hotelId,
    actorId: input.actor?.id ?? "guest",
    actorName: input.actor?.name ?? input.guestName,
    actorRole: input.actor?.role ?? "system",
    entityType: "reservation",
    entityId: reservation.id,
    action: "create",
    message: `${room.name} icin ${reservation.status} rezervasyon olusturuldu.`,
    severity: reservation.status === "pending" ? "warning" : "info",
    metadata: {
      roomId: reservation.roomId,
      source: reservation.source,
      checkIn: reservation.checkIn,
      checkOut: reservation.checkOut,
    },
  });

  return reservation;
}

export async function createGuestReservation(input: {
  hotelId: string;
  roomId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes: string;
  adults: number;
  children: number;
  checkIn: string;
  checkOut: string;
}) {
  return createReservation({
    ...input,
    status: "pending",
    source: "guest_web",
    createdBy: "guest",
  });
}

export async function createPanelReservation(
  input: {
    hotelId: string;
    roomId: string;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    notes: string;
    adults: number;
    children: number;
    checkIn: string;
    checkOut: string;
    status: ReservationStatus;
  },
  actor: SessionUser,
) {
  return createReservation({
    ...input,
    source: actor.role === "business_admin" ? "business_panel" : "developer_panel",
    createdBy: actor.id,
    actor,
  });
}

export async function getBusinessReservationSummary(hotelId: string) {
  const reservations = await listReservations(hotelId);
  return {
    total: reservations.length,
    confirmed: reservations.filter((item) => item.status === "confirmed").length,
    pending: reservations.filter((item) => item.status === "pending").length,
    totalRevenue: reservations
      .filter((item) => item.status === "confirmed")
      .reduce((sum, item) => sum + item.totalPrice, 0),
  };
}
