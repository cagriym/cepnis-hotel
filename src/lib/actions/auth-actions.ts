"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  getDefaultRouteForRole,
  HOTEL_COOKIE,
  ROLE_COOKIE,
  USER_COOKIE,
} from "@/lib/auth/constants";
import { defaultHotelId } from "@/lib/data/seed";
import { getDemoDb } from "@/lib/data/demo-db";
import type { FormState } from "@/lib/actions/form-state";
import { appendAuditLog } from "@/lib/services/audit-service";
import { loginSchema } from "@/lib/validation/schemas";

export async function loginAction(_: FormState, formData: FormData): Promise<FormState> {
  const parsed = loginSchema.safeParse({
    role: formData.get("role"),
    email: formData.get("email"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Giris dogrulanamadi.",
    };
  }

  const db = getDemoDb();
  const user = db.users.find(
    (item) => item.role === parsed.data.role && item.email === parsed.data.email,
  );

  if (!user) {
    return {
      status: "error",
      message:
        "Demo kullanicisi bulunamadi. business@cepnis.local, developer@cepnis.local veya superadmin@cepnis.local kullanin.",
    };
  }

  const cookieStore = await cookies();
  cookieStore.set(ROLE_COOKIE, user.role, { httpOnly: true, sameSite: "lax", path: "/" });
  cookieStore.set(USER_COOKIE, user.id, { httpOnly: true, sameSite: "lax", path: "/" });
  cookieStore.set(HOTEL_COOKIE, user.hotelIds[0] ?? defaultHotelId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });

  await appendAuditLog({
    hotelId: user.hotelIds[0] ?? defaultHotelId,
    actorId: user.id,
    actorName: user.name,
    actorRole: user.role,
    entityType: "auth",
    entityId: user.id,
    action: "login",
    message: `${user.name} panel oturumu baslatti.`,
    severity: "info",
  });

  redirect(getDefaultRouteForRole(user.role));
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(ROLE_COOKIE);
  cookieStore.delete(USER_COOKIE);
  cookieStore.delete(HOTEL_COOKIE);
  redirect("/portal/login");
}
