"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getActiveHotelId, getSessionUser } from "@/lib/auth/session";
import type { FormState } from "@/lib/actions/form-state";
import { createAvailabilityBlock } from "@/lib/services/availability-service";
import { updateSystemSettings, updateUserRole } from "@/lib/services/platform-service";
import {
  createGuestReservation,
  createPanelReservation,
} from "@/lib/services/reservation-service";
import { updateRoomStatus } from "@/lib/services/room-service";
import {
  availabilityBlockSchema,
  manualReservationSchema,
  reservationSchema,
  roleUpdateSchema,
  roomStatusSchema,
  settingsUpdateSchema,
} from "@/lib/validation/schemas";

export async function createGuestReservationAction(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const hotelId = await getActiveHotelId();
  const parsed = reservationSchema.safeParse({
    roomId: formData.get("roomId"),
    guestName: formData.get("guestName"),
    guestEmail: formData.get("guestEmail"),
    guestPhone: formData.get("guestPhone"),
    notes: formData.get("notes") ?? "",
    adults: formData.get("adults"),
    children: formData.get("children"),
    checkIn: formData.get("checkIn"),
    checkOut: formData.get("checkOut"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Rezervasyon formu dogrulanamadi.",
    };
  }

  try {
    const reservation = await createGuestReservation({
      hotelId,
      ...parsed.data,
    });

    revalidatePath("/");
    redirect(`/reservation/${reservation.id}`);
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Rezervasyon olusturulamadi.",
    };
  }
}

export async function createManualReservationAction(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await getSessionUser();
  const hotelId = await getActiveHotelId();

  if (!session) {
    return {
      status: "error",
      message: "Panel oturumu bulunamadi.",
    };
  }

  const parsed = manualReservationSchema.safeParse({
    roomId: formData.get("roomId"),
    guestName: formData.get("guestName"),
    guestEmail: formData.get("guestEmail"),
    guestPhone: formData.get("guestPhone"),
    notes: formData.get("notes") ?? "",
    adults: formData.get("adults"),
    children: formData.get("children"),
    checkIn: formData.get("checkIn"),
    checkOut: formData.get("checkOut"),
    status: formData.get("status") ?? "confirmed",
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Manuel rezervasyon dogrulanamadi.",
    };
  }

  try {
    await createPanelReservation(
      {
        hotelId,
        ...parsed.data,
      },
      session,
    );

    revalidatePath("/business");
    revalidatePath("/business/reservations");
    revalidatePath("/business/calendar");
    redirect("/business/reservations");
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Kayit olusturulamadi.",
    };
  }
}

export async function createAvailabilityBlockAction(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await getSessionUser();
  const hotelId = await getActiveHotelId();

  if (!session) {
    return {
      status: "error",
      message: "Panel oturumu bulunamadi.",
    };
  }

  const parsed = availabilityBlockSchema.safeParse({
    roomId: formData.get("roomId"),
    startAt: formData.get("startAt"),
    endAt: formData.get("endAt"),
    type: formData.get("type"),
    reason: formData.get("reason"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Blokaj formu dogrulanamadi.",
    };
  }

  try {
    await createAvailabilityBlock({
      hotelId,
      actor: session,
      ...parsed.data,
    });

    revalidatePath("/business/availability");
    revalidatePath("/business/calendar");
    redirect("/business/availability");
  } catch (error) {
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Blokaj olusturulamadi.",
    };
  }
}

export async function updateRoomStatusAction(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await getSessionUser();
  if (!session) {
    return { status: "error", message: "Panel oturumu bulunamadi." };
  }

  const parsed = roomStatusSchema.safeParse({
    roomId: formData.get("roomId"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Oda durumu guncellenemedi.",
    };
  }

  await updateRoomStatus(parsed.data.roomId, parsed.data.status);
  revalidatePath("/business/rooms");
  redirect("/business/rooms");
}

export async function updateUserRoleAction(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await getSessionUser();
  if (!session) {
    return { status: "error", message: "Panel oturumu bulunamadi." };
  }

  const parsed = roleUpdateSchema.safeParse({
    userId: formData.get("userId"),
    role: formData.get("role"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Rol guncellenemedi.",
    };
  }

  await updateUserRole(parsed.data.userId, parsed.data.role, session.name, session.role);
  revalidatePath("/developer/roles");
  redirect("/developer/roles");
}

export async function updateSystemSettingsAction(
  _: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await getSessionUser();
  const hotelId = await getActiveHotelId();

  if (!session) {
    return { status: "error", message: "Panel oturumu bulunamadi." };
  }

  const parsed = settingsUpdateSchema.safeParse({
    minStayHours: formData.get("minStayHours"),
    maxAdvanceDays: formData.get("maxAdvanceDays"),
    checkInLeadHours: formData.get("checkInLeadHours"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Ayarlar guncellenemedi.",
    };
  }

  await updateSystemSettings(hotelId, parsed.data, session.name, session.role);
  revalidatePath("/developer/settings");
  redirect("/developer/settings");
}
