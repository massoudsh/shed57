/**
 * Minimal production error reporting for API routes / SSR paths.
 *
 * - Always logs to console (so `npm run dev`/server logs stay useful).
 * - In production, if `MONITORING_WEBHOOK_URL` is set, also POSTs a small
 *   redacted JSON payload there (e.g. a Slack/Discord incoming webhook, or
 *   any HTTP endpoint you control). No-ops silently if unset — monitoring
 *   is entirely opt-in via env var.
 * - Never sends the raw `context` object as-is: known-sensitive keys are
 *   redacted before anything leaves the process.
 *
 * See docs/OBSERVABILITY.md for setup.
 */

const SENSITIVE_KEY_PATTERN = /pass|token|secret|key|auth|cookie|session/i

function redact(context?: Record<string, unknown>): Record<string, unknown> | undefined {
  if (!context) return undefined
  const safe: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(context)) {
    safe[key] = SENSITIVE_KEY_PATTERN.test(key) ? '[redacted]' : value
  }
  return safe
}

export function reportError(scope: string, error: unknown, context?: Record<string, unknown>) {
  const message = error instanceof Error ? error.message : String(error)
  console.error(`[${scope}] failed:`, error)

  const webhookUrl = process.env.MONITORING_WEBHOOK_URL
  if (process.env.NODE_ENV !== 'production' || !webhookUrl) return

  const payload = {
    scope,
    message,
    stack: error instanceof Error ? error.stack : undefined,
    context: redact(context),
    timestamp: new Date().toISOString()
  }

  // Fire-and-forget: monitoring must never break the actual request.
  fetch(webhookUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(payload)
  }).catch((err) => {
    console.error('[monitoring] failed to report error:', err)
  })
}
