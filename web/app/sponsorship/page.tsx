import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'

export default function SponsorshipPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="حمایت مالی">
        <p className="text-muted-foreground">
          برای پیشنهاد همکاری یا حمایت از پروژه‌ها، از{' '}
          <a href="/links" className="text-brand-link">
            لینک‌های تماس
          </a>{' '}
          استفاده کنید.
        </p>
      </SubpageLayout>
    </SiteShell>
  )
}
