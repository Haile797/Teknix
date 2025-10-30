// middleware.ts
import { getToken } from "next-auth/jwt"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export async function middleware(req: NextRequest) {
  const token = await getToken({ req })
  const url = req.nextUrl

  // Nếu chưa login → đẩy về /login
  if (!token) {
    url.pathname = "/login"
    return NextResponse.redirect(url)
  }

  // Nếu đã login nhưng không phải admin → chặn
  if (url.pathname.startsWith("/admin") && token.role !== "ADMIN") {
    url.pathname = "/" // hoặc "/403"
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*", "/admin"],
};
