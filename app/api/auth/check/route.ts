import { NextRequest, NextResponse } from 'next/server'
import { SESSION_KEY } from '@/lib/auth'

export async function GET(request: NextRequest) {
  const isAuthenticated = request.cookies.get(SESSION_KEY)?.value === 'true'
  return NextResponse.json({ authenticated: isAuthenticated })
}
