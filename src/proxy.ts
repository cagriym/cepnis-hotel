import { NextResponse, type NextRequest } from "next/server";
import { canAccessScope, getDefaultRouteForRole, ROLE_COOKIE } from "@/lib/auth/constants";
import type { PanelRole, PanelScope } from "@/lib/types/domain";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const scope: PanelScope = pathname.startsWith("/developer") ? "developer" : "business";
  const role = request.cookies.get(ROLE_COOKIE)?.value as PanelRole | undefined;

  if (!role) {
    return NextResponse.redirect(new URL("/portal/login", request.url));
  }

  if (!canAccessScope(role, scope)) {
    return NextResponse.redirect(new URL(getDefaultRouteForRole(role), request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/business/:path*", "/developer/:path*"],
};
