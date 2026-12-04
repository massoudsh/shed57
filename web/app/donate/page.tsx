import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'

export default function DonatePage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="دونیت" backHref="/">
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>اگر محتوای سوله ۵۷ برایتان ارزشمند است، می‌توانید از طریق رمزارز یا روش‌های بانکی از ادامه کار حمایت کنید.</p>
          <section className="vf-card trippy-liquid p-5">
            <h2 className="font-bold text-foreground">رمزارز</h2>
            <p className="mt-2 text-sm">آدرس‌ها در نسخه production از متغیرهای محیطی یا تنظیمات امن بارگذاری می‌شوند.</p>
          </section>
          <section className="vf-card trippy-liquid p-5">
            <h2 className="font-bold text-foreground">بانکی (ایران)</h2>
            <p className="mt-2 text-sm">شماره کارت / شبا پس از تأیید دستی در این بخش منتشر می‌شود.</p>
          </section>
        </div>
      </SubpageLayout>
    </SiteShell>
  )
}
