import { siteConfig } from '@/lib/site-config'

interface SiteFooterProps {
  isRTL: boolean
}

export function SiteFooter({ isRTL }: SiteFooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-16 w-full max-w-[72rem] px-4 pb-10 text-sm text-muted-foreground">
      <div className="flex flex-col gap-4 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {siteConfig.author} — {isRTL ? 'کارگاه شخصی فکر، تصویر و صدا' : 'Personal workshop of thought, image, and sound'}
        </p>
        <ul className="flex flex-wrap gap-4">
          {siteConfig.footer.social.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noreferrer noopener">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-3 text-xs opacity-70">
        {isRTL ? 'نسخه Next.js — استایل trippy مدرن' : 'Next.js build — modern trippy style'}
      </p>
    </footer>
  )
}
