/**
 * assets.ts
 * آدرس دارایی‌ها (تصاویر، فونت‌ها) را بر اساس محیط برمی‌گرداند.
 *
 * اگر PUBLIC_ASSET_BASE تنظیم شده باشد (مثلاً http://192.168.1.x:8080)،
 * دارایی‌ها از Raspberry Pi لوکال سرو می‌شوند.
 * در غیر این صورت از همان سرور اصلی بارگذاری می‌شوند.
 *
 * استفاده:
 *   import { assetUrl } from '@/utils/assets'
 *   <img src={assetUrl('/images/photo.jpg')} />
 *   <link rel="preload" href={assetUrl('/fonts/persian/Vazir.ttf')} as="font" />
 */

const base = (import.meta.env.PUBLIC_ASSET_BASE ?? '').replace(/\/$/, '')

export function assetUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  return base ? `${base}${normalized}` : normalized
}
