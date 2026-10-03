import { FrameworkView } from '@/components/FrameworkView'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'

export default function FrameworkPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="چارچوب ۱۸ ساعته" backHref="/">
        <FrameworkView />
      </SubpageLayout>
    </SiteShell>
  )
}
