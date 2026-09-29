# Observability: analytics & error monitoring

Configured via environment variables. Analytics UI is not wired in the
Next.js app yet; error reporting is active in API routes.

## Error monitoring

`web/lib/monitoring.ts` exports `reportError(scope, error, context?)`
for API route `catch` blocks (see `web/app/api/subscribe/route.ts`).

- Always logs to `console.error`.
- In production, if `MONITORING_WEBHOOK_URL` is set, POSTs a redacted
  JSON payload to that URL (Slack/Discord webhook, etc.).
- Sensitive context keys are redacted before leaving the process.

```bash
MONITORING_WEBHOOK_URL="https://hooks.slack.com/services/..."
```

## Analytics (future)

To add privacy-first analytics in Next.js, use a client component in
`web/app/layout.tsx` gated on `process.env.NEXT_PUBLIC_ANALYTICS_*`
and extend `web/middleware.ts` CSP if needed.
