import type { Metadata } from 'next'
import { FekrgahBoard } from '@/components/FekrgahBoard'
import { FekrgahObservers } from '@/components/FekrgahObservers'
import { getAllObservations } from '@/lib/observers'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'فکرگاه',
  description:
    'فکرگاه: یک مغزِ جمعی از نورون‌هایی که فکرها را به هم وصل می‌کنند. فکرت را بگذار، هم‌فکر از زاویه‌های تازه نگاهش می‌کند، حلقه جلو می‌رود و آخرش نامه‌ای از فکرت برایت برمی‌گردد.',
  path: '/fekrgah',
  images: [{ url: '/rama/mycelium-neural.jpg', alt: 'مغز میسلیومی فکرگاه' }]
})

export default function FekrgahPage() {
  const observations = getAllObservations()

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">مغزِ جمعی</span>
        <h1 className="page-head__title">فکرگاه</h1>
        <p className="page-head__lede">
          جایی که فکرت را زمین می‌گذاری و یک صدای دیگر — هم‌فکر — می‌آید از چند زاویه نگاهش
          می‌کند. تو جواب می‌دهی، او دوباره می‌خواند و حلقه جلو می‌رود؛ هر دور یک نورون تازه
          روشن می‌شود، به نورون‌های هم‌خانواده‌اش وصل می‌ماند، و آخرش فکرگاه همان فکر را به شکل
          نامه‌ای به خودت برمی‌گرداند. فکرت را با یک لینک هم می‌توانی به مغز کسی دیگر بفرستی.
          پایین‌تر، دفترچهٔ ناظران هم همین‌جا مانده است.
        </p>
      </header>

      <FekrgahBoard />

      <FekrgahObservers entries={observations} />
    </>
  )
}
