# Observability: analytics & error monitoring

Both features below are **off by default**, **production-only**, and
configured entirely through environment variables — no code changes
needed to enable/disable or switch providers.

## Analytics (privacy-first)

`src/components/Analytics.astro` conditionally renders a single
`<script>` tag, only when `import.meta.env.PROD` is true. It is never
rendered on `/admin` or `/auth/*` (see `BaseLayout.astro`), and never
during local development.

### Enable it

Set in your production `.env` (or host's env config):

```bash
PUBLIC_ANALYTICS_PROVIDER="plausible"   # or "umami"
PUBLIC_ANALYTICS_DOMAIN="massoud.dev"   # Plausible: your domain; Umami: website UUID
# Optional — only needed for a self-hosted Plausible/Umami instance:
PUBLIC_ANALYTICS_SCRIPT_SRC="https://analytics.yourdomain.com/js/script.js"
```

Leave `PUBLIC_ANALYTICS_PROVIDER` unset (or `"none"`) to disable
analytics entirely.

### CSP

`astro.config.ts` (`getSecurityHeaders`) automatically widens
`Content-Security-Policy: script-src` to allow the configured
analytics script origin (derived from `PUBLIC_ANALYTICS_SCRIPT_SRC`,
or a sane default per provider). No manual CSP edits needed.

### Adding another provider

Add an entry to the `PROVIDERS` map in `Analytics.astro` and to
`DEFAULT_ANALYTICS_ORIGIN` in `astro.config.ts`. Prefer providers that
work as a single `<script>` tag with a `data-*` attribute (Plausible,
Umami, Simple Analytics) — no npm package required.

## Error monitoring

`src/utils/monitoring.ts` exports `reportError(scope, error, context?)`
for use in API route `catch` blocks (see `src/pages/api/subscribe.ts`
for the reference usage).

- Always logs to `console.error` (useful in dev and in server logs).
- In production, if `MONITORING_WEBHOOK_URL` is set, also POSTs a
  small JSON payload (`scope`, `message`, `stack`, redacted `context`,
  `timestamp`) to that URL — e.g. a Slack/Discord incoming webhook, or
  any HTTP endpoint you control (including a Sentry-compatible relay).
- Any `context` key matching `pass|token|secret|key|auth|cookie|session`
  (case-insensitive) is replaced with `"[redacted]"` before it ever
  leaves the process.
- Fire-and-forget: a failed webhook POST never breaks the actual
  request/response.

### Enable it

```bash
MONITORING_WEBHOOK_URL="https://hooks.slack.com/services/..."
```

Leave it unset to keep monitoring as console-only logging (the
default, safe for local dev).

### Adding it to more routes

```ts
import { reportError } from '@/utils/monitoring'

try {
  // ...
} catch (error) {
  reportError('route-name', error, { userId }) // context is optional
  return json({ success: false }, 500)
}
```

Only wire this into `catch` blocks that represent real, unexpected
failures — not expected/benign catches (e.g. optional API fallbacks).
