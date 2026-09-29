import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'
import { siteConfig } from '@/lib/site-config'

export default function LinksPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="لینک‌ها">
        <ul className="space-y-3">
          {siteConfig.footer.social.map((item) => (
            <li key={item.href}>
              <a href={item.href} target="_blank" rel="noreferrer noopener" className="text-brand-link">
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="https://massoud.dev" className="text-brand-link">
              massoud.dev
            </a>
          </li>
        </ul>
      </SubpageLayout>
    </SiteShell>
  )
}
