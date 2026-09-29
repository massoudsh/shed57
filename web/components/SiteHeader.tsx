import Link from 'next/link'
import { siteConfig } from '@/lib/site-config'
import { ThemeToggle } from '@/components/ThemeProvider'

interface SiteHeaderProps {
  isRTL: boolean
}

export function SiteHeader({ isRTL }: SiteHeaderProps) {
  return (
    <header className="site-header sticky top-0 z-50 w-full max-w-[72rem] px-4 py-3">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/60 bg-background/75 px-4 py-2 backdrop-blur-md">
        <Link href={isRTL ? '/' : '/en'} className="font-bold text-foreground trippy-title text-lg">
          {siteConfig.title}
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm" aria-label={isRTL ? 'منوی اصلی' : 'Main'}>
          {siteConfig.header.menu.slice(0, 6).map((item) => (
            <Link key={item.link} href={item.link} className="text-muted-foreground hover:text-foreground">
              {item.title}
            </Link>
          ))}
          <Link href={isRTL ? '/en' : '/'} className="text-brand-link text-sm">
            {isRTL ? 'EN' : 'FA'}
          </Link>
          <ThemeToggle isRTL={isRTL} />
        </nav>
      </div>
    </header>
  )
}
