'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { AuthService } from '@/lib/auth'
import { LoginSchema, SecurityUtils } from '@/lib/security'

export async function loginAction(formData: FormData) {
  const raw = {
    email: formData.get('email'),
    password: formData.get('password')
  }
  const validation = SecurityUtils.validateInput(LoginSchema, raw)
  if (!validation.success) {
    return { error: validation.errors[0] ?? 'Invalid input' }
  }

  try {
    const result = await AuthService.loginUser(validation.data)
    const cookieStore = await cookies()
    const maxAge = 7 * 24 * 60 * 60
    cookieStore.set('session-token', result.sessionToken, {
      path: '/',
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge
    })
    cookieStore.set('jwt-token', result.jwtToken, {
      path: '/',
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge
    })
  } catch (error) {
    return { error: error instanceof Error ? error.message : 'Login failed' }
  }

  const redirectTo = formData.get('redirect')
  redirect(typeof redirectTo === 'string' && redirectTo.startsWith('/') ? redirectTo : '/admin')
}
