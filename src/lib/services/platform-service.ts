import { getDemoDb } from "@/lib/data/demo-db";
import type { PanelRole } from "@/lib/types/domain";
import { appendAuditLog, listAuditLogs } from "@/lib/services/audit-service";
import { getBusinessReservationSummary } from "@/lib/services/reservation-service";
import { getRoomOperationalStats } from "@/lib/services/room-service";

export async function getHotel(hotelId: string) {
  const db = getDemoDb();
  const hotel = db.hotels.find((item) => item.id === hotelId);
  if (!hotel) {
    throw new Error("Otel tanimi bulunamadi.");
  }

  return hotel;
}

export async function listUsers() {
  const db = getDemoDb();
  return [...db.users].sort((left, right) => left.name.localeCompare(right.name, "tr"));
}

export async function updateUserRole(userId: string, role: PanelRole, actorName: string, actorRole: PanelRole) {
  const db = getDemoDb();
  const user = db.users.find((item) => item.id === userId);
  if (!user) {
    throw new Error("Kullanici bulunamadi.");
  }

  user.role = role;

  await appendAuditLog({
    hotelId: user.hotelIds[0],
    actorId: "role-manager",
    actorName,
    actorRole,
    entityType: "user",
    entityId: user.id,
    action: "update-role",
    message: `${user.name} rol kaydi ${role} olarak guncellendi.`,
    severity: "warning",
  });

  return user;
}

export async function getSystemSettings(hotelId: string) {
  const db = getDemoDb();
  const settings = db.settings.find((item) => item.hotelId === hotelId);
  if (!settings) {
    throw new Error("Sistem ayarlari bulunamadi.");
  }

  return settings;
}

export async function updateSystemSettings(
  hotelId: string,
  input: {
    minStayHours: number;
    maxAdvanceDays: number;
    checkInLeadHours: number;
  },
  actorName: string,
  actorRole: PanelRole,
) {
  const db = getDemoDb();
  const settings = db.settings.find((item) => item.hotelId === hotelId);
  if (!settings) {
    throw new Error("Sistem ayarlari bulunamadi.");
  }

  settings.minStayHours = input.minStayHours;
  settings.maxAdvanceDays = input.maxAdvanceDays;
  settings.checkInLeadHours = input.checkInLeadHours;

  await appendAuditLog({
    hotelId,
    actorId: "settings-manager",
    actorName,
    actorRole,
    entityType: "settings",
    entityId: settings.id,
    action: "update",
    message: "Rezervasyon politika ayarlari guncellendi.",
    severity: "info",
  });

  return settings;
}

export async function getBusinessDashboardData(hotelId: string) {
  const [reservationSummary, roomStats, auditLogs] = await Promise.all([
    getBusinessReservationSummary(hotelId),
    getRoomOperationalStats(hotelId),
    listAuditLogs(hotelId),
  ]);

  return {
    reservationSummary,
    roomStats,
    latestLogs: auditLogs.slice(0, 4),
  };
}

export async function getDeveloperDashboardData(hotelId: string) {
  const db = getDemoDb();
  const [businessDashboard, auditLogs] = await Promise.all([
    getBusinessDashboardData(hotelId),
    listAuditLogs(),
  ]);

  return {
    businessDashboard,
    hotels: db.hotels,
    users: db.users,
    auditLogs: auditLogs.slice(0, 6),
    systemStats: {
      hotelCount: db.hotels.length,
      userCount: db.users.length,
      reservationCount: db.reservations.length,
      blockedWindowCount: db.availabilityBlocks.length,
    },
  };
}
