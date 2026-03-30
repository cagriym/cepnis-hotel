import { cookies } from "next/headers";
import { defaultHotelId } from "@/lib/data/seed";
import { getDemoDb } from "@/lib/data/demo-db";
import { HOTEL_COOKIE, ROLE_COOKIE, USER_COOKIE } from "@/lib/auth/constants";
import type { PanelRole, SessionUser } from "@/lib/types/domain";

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const role = cookieStore.get(ROLE_COOKIE)?.value as PanelRole | undefined;
  const userId = cookieStore.get(USER_COOKIE)?.value;

  if (!role || !userId) {
    return null;
  }

  const db = getDemoDb();
  const user = db.users.find((item) => item.id === userId && item.role === role);

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    hotelIds: user.hotelIds.length > 0 ? user.hotelIds : [defaultHotelId],
    title: user.title,
  };
}

export async function getActiveHotelId(): Promise<string> {
  const cookieStore = await cookies();
  return cookieStore.get(HOTEL_COOKIE)?.value ?? defaultHotelId;
}
