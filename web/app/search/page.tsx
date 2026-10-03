import { SiteShell } from '@/components/SiteShell'
import { SearchClient } from '@/components/SearchClient'
import { SubpageLayout } from '@/components/SubpageLayout'

export default function SearchPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="جستجو" backHref="/blog">
        <SearchClient />
      </SubpageLayout>
    </SiteShell>
  )
}
