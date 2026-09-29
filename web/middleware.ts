import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { SecurityUtils } from '@/lib/security'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()
  const headers = SecurityUtils.getSecureHeaders()
  for (const [key, value] of Object.entries(headers)) {
    response.headers.set(key, value)
  }
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)']
}
