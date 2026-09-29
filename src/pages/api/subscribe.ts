import type { APIRoute } from 'astro'
import { DatabaseService } from '@/lib/database'
import { SecurityUtils, SubscribeSchema } from '@/lib/security'
import { reportError } from '@/utils/monitoring'

export const prerender = false

// 5 signups per IP per 10 minutes is plenty for a real visitor, cheap to
// block bots hammering the endpoint.
const rateLimiter = SecurityUtils.createRateLimiter(5, 10 * 60 * 1000)

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' }
  })
}

export const POST: APIRoute = async (context) => {
  const { request } = context
  let ip = 'unknown'
  try {
    ip = context.clientAddress || 'unknown'
  } catch {
    // clientAddress not available in this runtime — fall back to a shared bucket.
  }
  if (!rateLimiter(ip)) {
    return json({ success: false, message: 'Too many requests. Please try again later.' }, 429)
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json({ success: false, message: 'Invalid request body.' }, 400)
  }

  const validation = SecurityUtils.validateInput(SubscribeSchema, body)
  if (!validation.success) {
    // Honeypot tripped or invalid email — respond generically without
    // revealing which check failed to bots.
    return json({ success: false, message: validation.errors[0] }, 400)
  }

  const email = SecurityUtils.sanitizeInput(validation.data.email).toLowerCase()

  try {
    const existing = await DatabaseService.findSubscriberByEmail(email)

    if (existing?.status === 'ACTIVE') {
      return json({ success: true, message: 'You are already subscribed.' })
    }

    if (existing?.status === 'UNSUBSCRIBED') {
      await DatabaseService.resubscribe(email)
      return json({ success: true, message: 'Welcome back! You are subscribed again.' })
    }

    await DatabaseService.createSubscriber({
      email,
      unsubscribeToken: SecurityUtils.generateSecureToken(32)
    })

    return json({ success: true, message: 'Thanks for subscribing!' })
  } catch (error) {
    reportError('subscribe', error, { email })
    return json({ success: false, message: 'Something went wrong. Please try again.' }, 500)
  }
}
