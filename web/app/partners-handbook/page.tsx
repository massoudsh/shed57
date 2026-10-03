import { PartnersHandbookView } from '@/components/PartnersHandbookView'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'

export default function PartnersHandbookPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="مرام‌نامه شرکا" backHref="/">
        <PartnersHandbookView />
      </SubpageLayout>
    </SiteShell>
  )
}
