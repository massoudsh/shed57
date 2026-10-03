import { cookies } from 'next/headers'
import { AuthService } from '@/lib/auth'

export async function getSessionUser() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('session-token')?.value
  if (!sessionToken) return null
  return AuthService.verifySession(sessionToken)
}

export async function requireAdminSession() {
  const cookieStore = await cookies()
  const sessionToken = cookieStore.get('session-token')?.value
  if (!sessionToken) return null
  try {
    return await AuthService.requireRole(sessionToken, 'ADMIN')
  } catch {
    return null
  }
}
