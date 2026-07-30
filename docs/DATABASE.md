# Database workflows (Prisma)

The Prisma schema (`prisma/schema.prisma`) currently covers auth
(`User`, `Session`, `PasswordResetToken`), the admin/editorial model
(`Post`, `Comment`, `Like`, `Tag`, `Category`, `SearchIndex`), `File`,
`Setting`, `PageView` and `Subscriber`.

> **Note on `Post`:** the public blog is rendered entirely from the
> Markdown/MDX content collection in `src/content/blog/` (see
> [`CONTENT-WORKFLOW.md`](./CONTENT-WORKFLOW.md)). The Prisma `Post`
> model currently only backs the `/admin` dashboard stats — it is not
> the source of the live blog. Keep this in mind before wiring new
> features to it.

## Local setup

```bash
npm run setup:env      # copy env.example -> .env and fill in secrets
npm run db:generate    # generate Prisma client (also runs on postinstall)
npm run db:push        # sync schema to your dev database (no migration history)
npm run db:seed        # optional: seed dev data (see prisma/seed.ts)
npm run db:studio      # optional: browse data with Prisma Studio
```

`db:push` is fine for local iteration. It does **not** create a
migration history file, so it must not be used against production.

## Schema validation (CI)

`npx prisma validate` runs automatically in CI (`.github/workflows/ci.yml`)
on every push/PR. It only checks the schema is syntactically valid and
internally consistent — it does **not** connect to a real database, so
CI uses a dummy `DATABASE_URL` and no secrets are required.

## Production migrations — checklist

Production changes must go through real migrations, not `db:push`:

1. **Locally**, after changing `schema.prisma`, create a migration:
   ```bash
   npx prisma migrate dev --name <short-description>
   ```
   Commit the generated folder under `prisma/migrations/`.
2. **Review the generated SQL** in the migration folder — confirm it
   doesn't silently drop columns/tables with live data.
3. **Backup the production database** before applying anything
   destructive (dropped/renamed columns, `NOT NULL` on existing data,
   etc.).
4. **Deploy the migration** on the target server (never in CI):
   ```bash
   npm run db:migrate:deploy   # = prisma migrate deploy
   ```
   This applies pending migrations without prompting and is safe to
   run non-interactively, but it still must be a deliberate, manual
   step run by whoever controls the production database — not an
   automatic CI job.
5. **Regenerate the Prisma client** if needed (`npm run db:generate`,
   also runs automatically via `postinstall`).

## Guardrails

- CI only ever runs `prisma validate` — never `db:push`,
  `migrate dev`, `migrate deploy`, `migrate reset`, or `db:seed`.
- `migrate reset` and any destructive command must only be run
  manually, with an explicit human decision and a fresh backup.
- Seed data (`prisma/seed.ts`) is for local/dev use; do not run
  `db:seed` against production without reviewing what it inserts.
