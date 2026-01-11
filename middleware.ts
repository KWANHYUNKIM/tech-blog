import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { SESSION_KEY } from './lib/auth'

export function middleware(request: NextRequest) {
  // 관리자 페이지 보호
  if (request.nextUrl.pathname.startsWith('/admin')) {
    const isAuthenticated = request.cookies.get(SESSION_KEY)?.value === 'true'

    // 로그인 페이지는 인증 없이 접근 가능
    if (request.nextUrl.pathname === '/admin/login') {
      return NextResponse.next()
    }

    // 인증되지 않은 경우 로그인 페이지로 리다이렉트
    if (!isAuthenticated) {
      return NextResponse.redirect(new URL('/admin/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/admin/:path*'],
}
