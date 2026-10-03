import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'

export default function TripsPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="سفرها">
        <p className="text-muted-foreground leading-relaxed">
          یادداشت‌های سفر و مواجهه با شهرها — در حال گسترش در هذیان و گالری تصاویر.
        </p>
      </SubpageLayout>
    </SiteShell>
  )
}
