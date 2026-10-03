import { TrippyAtmosphere } from '@/components/TrippyAtmosphere'
import { TrippyBodyClass } from '@/components/TrippyBodyClass'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'

interface SiteShellProps {
  lang: 'fa' | 'en'
  showBg?: boolean
  highlightColor?: string
  children: React.ReactNode
}

export function SiteShell({ lang, showBg = false, highlightColor, children }: SiteShellProps) {
  const isRTL = lang === 'fa'

  return (
    <>
      <TrippyBodyClass showBg={showBg} isRTL={isRTL} />
      <a href="#main-content" className="skip-to-content">
        {isRTL ? 'رفتن به محتوای اصلی' : 'Skip to main content'}
      </a>
      <TrippyAtmosphere />
      {showBg ? (
        <picture>
          <source srcSet="/images/bg.avif" type="image/avif" />
          <source srcSet="/images/bg.webp" type="image/webp" />
          <img
            src="/images/bg.png"
            alt=""
            aria-hidden
            className="pointer-events-none fixed inset-0 -z-10 h-full w-full object-cover opacity-25 select-none translate-y-16"
          />
        </picture>
      ) : null}
      {highlightColor ? (
        <div
          id="highlight-gradient"
          className="pointer-events-none absolute start-0 top-0 z-0 h-screen w-full opacity-25"
          style={{ backgroundImage: `linear-gradient(${highlightColor}, transparent)` }}
        />
      ) : null}
      <div
        className={`site-shell w-full max-w-[76rem] px-4 sm:px-7 lg:px-10 ${isRTL ? 'persian-content' : ''}`}
      >
        <SiteHeader isRTL={isRTL} />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter isRTL={isRTL} />
      </div>
    </>
  )
}
