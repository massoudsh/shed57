#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# clean.sh — پاک‌سازی پروژه shed57
# اجرا: bash scripts/clean.sh  (از ریشه پروژه)
# ─────────────────────────────────────────────────────────────────────────────

set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
BACKUP_NAME="shed57_backup_${TIMESTAMP}"
BACKUP_DEST="${HOME}/Desktop/${BACKUP_NAME}.tar.gz"

echo "═══════════════════════════════════════════════"
echo " پاک‌سازی پروژه: shed57"
echo " مسیر: $PROJECT_DIR"
echo "═══════════════════════════════════════════════"

# ── ۱. Backup ──────────────────────────────────────
echo ""
echo "▶ ساخت backup از فایل‌های مهم..."

# فقط سورس کد را backup می‌کنیم (بدون node_modules و build)
tar \
  --exclude='*/node_modules' \
  --exclude='*/.git' \
  --exclude='*/dist' \
  --exclude='*/build' \
  --exclude='*/.output' \
  --exclude='*/.astro' \
  --exclude='*/.cache' \
  --exclude='*.log' \
  -czf "$BACKUP_DEST" \
  -C "$(dirname "$PROJECT_DIR")" \
  "$(basename "$PROJECT_DIR")" 2>/dev/null || {
    echo "  ⚠ خطا در ساخت backup. ادامه بدیم؟ [y/N]"
    read -r confirm
    [[ "$confirm" =~ ^[Yy]$ ]] || exit 1
  }

echo "  ✓ Backup ذخیره شد: $BACKUP_DEST"

# ── ۲. اندازه قبل از پاک‌سازی ──────────────────────
echo ""
BEFORE=$(du -sh "$PROJECT_DIR" 2>/dev/null | cut -f1)
echo "▶ حجم فعلی پروژه: $BEFORE"

# ── ۳. پاک‌سازی node_modules ───────────────────────
echo ""
echo "▶ حذف node_modules ها..."
FOUND_NM=0
while IFS= read -r -d '' dir; do
  echo "  حذف: $dir"
  rm -rf "$dir"
  FOUND_NM=$((FOUND_NM + 1))
done < <(find "$PROJECT_DIR" -name "node_modules" -type d -prune -print0 2>/dev/null)

if [[ $FOUND_NM -eq 0 ]]; then
  echo "  — node_modules وجود ندارد"
else
  echo "  ✓ $FOUND_NM پوشه node_modules حذف شد"
fi

# ── ۴. پاک‌سازی build artifacts ────────────────────
echo ""
echo "▶ حذف build artifacts..."
BUILD_DIRS=("dist" "build" ".output" ".astro" ".vercel/output" ".cache" ".turbo")
FOUND_BUILD=0
for dir_name in "${BUILD_DIRS[@]}"; do
  while IFS= read -r -d '' dir; do
    echo "  حذف: $dir"
    rm -rf "$dir"
    FOUND_BUILD=$((FOUND_BUILD + 1))
  done < <(find "$PROJECT_DIR" -name "$dir_name" -type d -not -path "*/node_modules/*" -print0 2>/dev/null)
done

if [[ $FOUND_BUILD -eq 0 ]]; then
  echo "  — build artifact وجود ندارد"
else
  echo "  ✓ $FOUND_BUILD پوشه build حذف شد"
fi

# ── ۵. پاک‌سازی فایل‌های log ────────────────────────
echo ""
echo "▶ حذف فایل‌های log..."
LOG_PATTERNS=("*.log" "*.log.*" "npm-debug.log*" "yarn-debug.log*" "yarn-error.log*" "bun-error.log*")
FOUND_LOG=0
for pattern in "${LOG_PATTERNS[@]}"; do
  while IFS= read -r -d '' file; do
    echo "  حذف: $file"
    rm -f "$file"
    FOUND_LOG=$((FOUND_LOG + 1))
  done < <(find "$PROJECT_DIR" -name "$pattern" -type f -not -path "*/node_modules/*" -print0 2>/dev/null)
done

if [[ $FOUND_LOG -eq 0 ]]; then
  echo "  — فایل log وجود ندارد"
else
  echo "  ✓ $FOUND_LOG فایل log حذف شد"
fi

# ── ۶. پاک‌سازی فایل‌های موقتی ─────────────────────
echo ""
echo "▶ حذف فایل‌های موقتی..."
TEMP_PATTERNS=("*.tmp" "*.temp" ".DS_Store" "Thumbs.db" "*.swp" "*.swo" "*~")
FOUND_TMP=0
for pattern in "${TEMP_PATTERNS[@]}"; do
  while IFS= read -r -d '' file; do
    echo "  حذف: $file"
    rm -f "$file"
    FOUND_TMP=$((FOUND_TMP + 1))
  done < <(find "$PROJECT_DIR" -name "$pattern" -type f -not -path "*/node_modules/*" -print0 2>/dev/null)
done

if [[ $FOUND_TMP -eq 0 ]]; then
  echo "  — فایل موقتی وجود ندارد"
else
  echo "  ✓ $FOUND_TMP فایل موقتی حذف شد"
fi

# ── ۷. هشدار nested git repo ────────────────────────
echo ""
echo "▶ بررسی nested git repositories..."
FOUND_NESTED=0
while IFS= read -r -d '' git_dir; do
  repo_dir="$(dirname "$git_dir")"
  if [[ "$repo_dir" != "$PROJECT_DIR" ]]; then
    echo "  ⚠ NESTED GIT REPO: $repo_dir"
    echo "    این پوشه یک git repo جداگانه دارد که submodule نیست."
    echo "    برای حذف .git داخلی (و تبدیل به پوشه معمولی):"
    echo "      rm -rf \"$git_dir\""
    FOUND_NESTED=$((FOUND_NESTED + 1))
  fi
done < <(find "$PROJECT_DIR" -name ".git" -not -path "$PROJECT_DIR/.git" -print0 2>/dev/null)

if [[ $FOUND_NESTED -eq 0 ]]; then
  echo "  ✓ هیچ nested git repo ای پیدا نشد"
fi

# ── ۸. خلاصه نهایی ──────────────────────────────────
echo ""
AFTER=$(du -sh "$PROJECT_DIR" 2>/dev/null | cut -f1)
echo "═══════════════════════════════════════════════"
echo " ✓ پاک‌سازی انجام شد"
echo " قبل: $BEFORE  →  بعد: $AFTER"
echo " Backup: $BACKUP_DEST"
echo "═══════════════════════════════════════════════"
echo ""
echo "برای نصب مجدد وابستگی‌ها:"
echo "  bun install"
echo ""
