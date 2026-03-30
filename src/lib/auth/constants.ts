import type { PanelRole, PanelScope } from "@/lib/types/domain";

export const ROLE_COOKIE = "cepnis-role";
export const USER_COOKIE = "cepnis-user";
export const HOTEL_COOKIE = "cepnis-hotel";

export const roleLabels: Record<PanelRole, string> = {
  business_admin: "Isletme Yoneticisi",
  developer: "Developer Admin",
  super_admin: "Super Admin",
};

export function getScopeForRole(role: PanelRole): PanelScope {
  return role === "business_admin" ? "business" : "developer";
}

export function canAccessScope(role: PanelRole, scope: PanelScope): boolean {
  if (scope === "business") {
    return role === "business_admin" || role === "developer" || role === "super_admin";
  }

  return role === "developer" || role === "super_admin";
}

export function getDefaultRouteForRole(role: PanelRole): string {
  return role === "business_admin" ? "/business" : "/developer";
}
