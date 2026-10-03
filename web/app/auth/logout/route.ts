import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { AuthService } from '@/lib/auth'

export async function GET(request: Request) {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('session-token')?.value
  if (sessionToken) {
    await AuthService.logoutUser(sessionToken)
  }
  cookieStore.delete('session-token')
  cookieStore.delete('jwt-token')
  const origin = new URL(request.url).origin
  return NextResponse.redirect(new URL('/', origin))
}
