import Image from 'next/image'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'

export default function PortraitPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="پرتره">
        <section className="about-face-hero trippy-liquid" style={{ ['--about-face' as string]: "url('/images/portrait/massoud.jpg')" }}>
          <div className="about-face-hero__overlay" aria-hidden />
          <div className="about-face-hero__content space-y-4">
            <p>پرتره و تصاویر مسیر — لحظه‌هایی از شهر، طبیعت و نور.</p>
            <Image src="/images/portrait/massoud.jpg" alt="مسعود شمیرانی" width={800} height={600} className="rounded-xl" />
          </div>
        </section>
      </SubpageLayout>
    </SiteShell>
  )
}
