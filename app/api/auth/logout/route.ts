import { NextResponse } from 'next/server'
import { SESSION_KEY } from '@/lib/auth'

export async function POST() {
  const response = NextResponse.json({ success: true })
  response.cookies.delete(SESSION_KEY)
  return response
}
