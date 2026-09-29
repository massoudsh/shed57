import { DatabaseService } from '@/lib/database'
import { jsonResponse } from '@/lib/json-response'
import { reportError } from '@/lib/monitoring'
import { SecurityUtils, SubscribeSchema } from '@/lib/security'

const rateLimiter = SecurityUtils.createRateLimiter(5, 10 * 60 * 1000)

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
  if (!rateLimiter(ip)) {
    return jsonResponse({ success: false, message: 'Too many requests. Please try again later.' }, { status: 429 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return jsonResponse({ success: false, message: 'Invalid request body.' }, { status: 400 })
  }

  const validation = SecurityUtils.validateInput(SubscribeSchema, body)
  if (!validation.success) {
    return jsonResponse({ success: false, message: validation.errors[0] }, { status: 400 })
  }

  const email = SecurityUtils.sanitizeInput(validation.data.email).toLowerCase()

  try {
    const existing = await DatabaseService.findSubscriberByEmail(email)
    if (existing?.status === 'ACTIVE') {
      return jsonResponse({ success: true, message: 'You are already subscribed.' })
    }
    if (existing?.status === 'UNSUBSCRIBED') {
      await DatabaseService.resubscribe(email)
      return jsonResponse({ success: true, message: 'Welcome back! You are subscribed again.' })
    }
    await DatabaseService.createSubscriber({
      email,
      unsubscribeToken: SecurityUtils.generateSecureToken(32)
    })
    return jsonResponse({ success: true, message: 'Thanks for subscribing!' })
  } catch (error) {
    reportError('subscribe', error, { email })
    return jsonResponse({ success: false, message: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
