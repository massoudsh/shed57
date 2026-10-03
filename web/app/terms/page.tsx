import Link from 'next/link'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'
import { termPages } from '@/lib/terms'

export default function TermsListPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="Site Policy">
        <ul className="space-y-3">
          {termPages.map((page) => (
            <li key={page.slug}>
              <Link href={`/terms/${page.slug}`} className="text-brand-link">
                {page.title}
              </Link>
            </li>
          ))}
        </ul>
      </SubpageLayout>
    </SiteShell>
  )
}
