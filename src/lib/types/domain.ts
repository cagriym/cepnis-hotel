export type PanelRole = "business_admin" | "developer" | "super_admin";

export type ReservationStatus = "pending" | "confirmed" | "cancelled";
export type ReservationSource =
  | "guest_web"
  | "business_panel"
  | "developer_panel";
export type RoomStatus = "active" | "maintenance" | "hidden";
export type AvailabilityType = "blocked" | "maintenance" | "hold";
export type AuditSeverity = "info" | "warning" | "critical";
export type PanelScope = "business" | "developer";

export interface Hotel {
  id: string;
  name: string;
  location: string;
  tagline: string;
  description: string;
  timezone: string;
  currency: string;
  minStayHours: number;
  checkInLabel: string;
  checkOutLabel: string;
  heroStat: string;
  premiumNote: string;
}

export interface Room {
  id: string;
  hotelId: string;
  name: string;
  slug: string;
  type: "Deluxe" | "Suite" | "Villa" | "Loft";
  basePrice: number;
  capacity: number;
  areaSqm: number;
  status: RoomStatus;
  accent: string;
  summary: string;
  features: string[];
}

export interface Reservation {
  id: string;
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
  totalPrice: number;
  createdAt: string;
  createdBy: string;
}

export interface AvailabilityBlock {
  id: string;
  hotelId: string;
  roomId: string;
  startAt: string;
  endAt: string;
  type: AvailabilityType;
  reason: string;
  createdAt: string;
  createdBy: string;
}

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: PanelRole;
  hotelIds: string[];
  title: string;
  status: "active" | "offline";
  lastActiveAt: string;
}

export interface AuditLog {
  id: string;
  hotelId?: string;
  actorId: string;
  actorName: string;
  actorRole: PanelRole | "system";
  entityType:
    | "reservation"
    | "availability"
    | "room"
    | "auth"
    | "settings"
    | "user"
    | "hotel";
  entityId: string;
  action: string;
  message: string;
  severity: AuditSeverity;
  createdAt: string;
  metadata?: Record<string, string>;
}

export interface SystemSettings {
  id: string;
  hotelId: string;
  allowPendingReservations: boolean;
  checkInLeadHours: number;
  maxAdvanceDays: number;
  minStayHours: number;
  maintenanceBufferHours: number;
}

export interface DemoDatabase {
  hotels: Hotel[];
  rooms: Room[];
  reservations: Reservation[];
  availabilityBlocks: AvailabilityBlock[];
  users: PlatformUser[];
  auditLogs: AuditLog[];
  settings: SystemSettings[];
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: PanelRole;
  hotelIds: string[];
  title: string;
}

export interface ReservationConflict {
  source: "reservation" | "availability";
  roomId: string;
  roomName: string;
  startAt: string;
  endAt: string;
  reason: string;
}

export interface BookingDraft {
  roomId: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
}
