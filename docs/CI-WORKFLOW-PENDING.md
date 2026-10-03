# تغییر در انتظار اعمال: CI workflow (`ci.yml`)

> **به‌روز ۲۰۲۶-۱۰-۰۳:** `.github/workflows/deploy-arvan.yml` روی `main` فعال است.
> Deploy production هنوز به secrets `DEPLOY_HOST` / `DEPLOY_USER` /
> `DEPLOY_SSH_KEY` و trigger دستی `workflow_dispatch` (یا SSH مستقیم به
> `85.198.50.188`) نیاز دارد. توکن این محیط نمی‌تواند secrets را لیست کند و
> `workflow_dispatch` API را با 403 رد می‌کند.

دیف `ci.yml` زیر (ایشو #13) اگر هنوز روی ریپو نیست، روی
`.github/workflows/ci.yml` اعمال شود. پس از اعمال کامل، این فایل قابل حذف است.

## دیف

```diff
diff --git a/.github/workflows/ci.yml b/.github/workflows/ci.yml
index 4348e80..e7eeb19 100644
--- a/.github/workflows/ci.yml
+++ b/.github/workflows/ci.yml
@@ -5,14 +5,20 @@ on:
     branches: [ main, develop ]
   pull_request:
     branches: [ main ]
+  workflow_dispatch:
+    inputs:
+      base_url:
+        description: 'Base URL to run post-deploy smoke tests against (optional)'
+        required: false
+        default: ''

 jobs:
   test:
     runs-on: ubuntu-latest
-
+
     steps:
     - uses: actions/checkout@v4
-
+
     - name: Setup Node.js
       uses: actions/setup-node@v4
       with:
@@ -28,6 +34,13 @@ jobs:
     - name: Run type checking
       run: npm run check

+    - name: Validate Prisma schema
+      run: npx prisma validate
+      env:
+        # Dummy connection string: `prisma validate` only checks schema syntax
+        # and does not connect to a database, so no real credentials are needed.
+        DATABASE_URL: 'postgresql://user:pass@localhost:5432/db'
+
     - name: Build project
       run: npm run build
       env:
@@ -37,3 +50,24 @@ jobs:
   # (Vercel is no longer used). Add a self-hosted deploy job here (e.g. SSH
   # into the server, git pull, npm ci, npm run build, restart the process
   # manager) once the target server/deploy method is decided.
+
+  # Optional post-deploy smoke test. Trigger manually from the Actions tab
+  # (workflow_dispatch) with a `base_url` input once a deployment finishes,
+  # or call this workflow from a future deploy job.
+  smoke-test:
+    if: github.event_name == 'workflow_dispatch' && inputs.base_url != ''
+    runs-on: ubuntu-latest
+    steps:
+      - uses: actions/checkout@v4
+
+      - name: Setup Node.js
+        uses: actions/setup-node@v4
+        with:
+          node-version: '20'
+          cache: 'npm'
+
+      - name: Install dependencies
+        run: npm ci
+
+      - name: Run smoke test against deployed URL
+        run: npm run smoke -- "${{ inputs.base_url }}"
```
