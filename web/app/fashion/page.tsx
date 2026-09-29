import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'

export default function FashionPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="استایل">
        <p className="text-muted-foreground leading-relaxed">یادداشت‌هایی درباره لباس، بافت شهر و زبان بصری شخصی.</p>
      </SubpageLayout>
    </SiteShell>
  )
}
