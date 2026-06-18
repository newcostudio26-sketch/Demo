import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const sitePassword = process.env.SITE_PASSWORD

  // If no password is set, allow all access
  if (!sitePassword) {
    return NextResponse.next()
  }

  const { pathname } = request.nextUrl

  // Allow access to login page and auth API
  if (pathname === "/login" || pathname.startsWith("/api/auth")) {
    return NextResponse.next()
  }

  // Check for auth cookie
  const authCookie = request.cookies.get("rallyframe_auth")

  if (authCookie?.value === "authenticated") {
    return NextResponse.next()
  }

  // Redirect to login
  return NextResponse.redirect(new URL("/login", request.url))
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public files
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
