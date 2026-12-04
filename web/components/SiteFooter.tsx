import { NewsletterSignup } from '@/components/NewsletterSignup'
import { siteConfig } from '@/lib/site-config'

interface SiteFooterProps {
  isRTL: boolean
}

export function SiteFooter({ isRTL }: SiteFooterProps) {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-12 w-full pb-10 text-sm text-muted-foreground">
      <NewsletterSignup />
      <div className="mt-6 flex flex-col gap-4 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {siteConfig.author} —{' '}
          {isRTL ? 'کارگاه شخصی فکر، تصویر و صدا' : 'Personal workshop of thought, image, and sound'}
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
    </footer>
  )
}
