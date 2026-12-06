import { NextRequest, NextResponse } from "next/server"
import { SESSION_COOKIE } from "@/modules/auth/domain/session"

export function proxy(request: NextRequest) {
  const isLogin = request.nextUrl.pathname === "/admin/login"
  const hasSessionCookie = request.cookies.has(SESSION_COOKIE)

  if (!isLogin && !hasSessionCookie) {
    return NextResponse.redirect(new URL("/admin/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}
