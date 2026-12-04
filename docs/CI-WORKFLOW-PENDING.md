# CI workflow status

> **به‌روز ۲۰۲۶-۱۰-۰۳ (Next migration):** `.github/workflows/ci.yml` now includes
> `workflow_dispatch` + optional smoke-test input, Prisma validate, and dual
> `npm ci` (root + `web/`). Issue #13 intent is applied on the Next cutover branch.
> This note can be deleted after merge if nothing else is pending.

> Deploy production still needs secrets `DEPLOY_HOST` / `DEPLOY_USER` /
> `DEPLOY_SSH_KEY` and trigger دستی `workflow_dispatch` (or SSH مستقیم).
