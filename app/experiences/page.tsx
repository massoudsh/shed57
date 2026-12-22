import type { Metadata } from 'next'
import { CollectionExplorer } from '@/components/CollectionExplorer'
import type { CollectionItem } from '@/components/CollectionCard'
import { getAllExperiences } from '@/lib/experiences'
import { faDigits, formatDate } from '@/lib/format'
import { mediaKindLabels, type MediaKind } from '@/lib/media-types'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'تجربه‌ها',
  description: 'تجربه‌های زیسته — هر کدام در قالبی که با آن جور بوده: متن، تصویر، صدا یا ویدیو.',
  path: '/experiences'
})

const mediaOrder: MediaKind[] = ['text', 'image', 'audio', 'video', 'mixed']

export default function ExperiencesPage() {
  const experiences = getAllExperiences()

  const items: CollectionItem[] = experiences.map((experience) => {
    const mediaLabel = mediaKindLabels[experience.media]
    const meta = [
      experience.kind && experience.kind !== mediaLabel ? mediaLabel : null,
      experience.galleryCount > 0
        ? `${faDigits(experience.galleryCount)} قاب`
        : null
    ]
      .filter((part): part is string => part !== null)
      .join(' · ')

    return {
      slug: experience.slug,
      href: `/experiences/${experience.slug}`,
      title: experience.title,
      summary: experience.summary,
      badge: experience.kind ?? mediaLabel,
      badgeTone: 'peach',
      filterKey: experience.media,
      dateLabel: formatDate(experience.date),
      dateISO: experience.date.toISOString(),
      tags: experience.tags,
      image: experience.cover,
      imageAlt: experience.coverAlt,
      meta: meta || undefined
    }
  })

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">زیسته‌ها</span>
        <h1 className="page-head__title">تجربه‌ها</h1>
        <p className="page-head__lede">
          چیزهایی که زیسته‌ام و یاد گرفته‌ام — بی‌ترتیب و بدون قالب ثابت. هر تجربه می‌تواند
          یک نوشتهٔ کوتاه باشد، یک عکس، یک قطعهٔ صدا یا ویدیویی از یک روز.
        </p>
      </header>

      <section className="section" aria-label="فهرست تجربه‌ها">
        {items.length > 0 ? (
          <CollectionExplorer
            items={items}
            filters={[
              { key: 'all', label: 'همه' },
              ...mediaOrder.map((key) => ({ key, label: mediaKindLabels[key] }))
            ]}
            placeholder="دنبال چه تجربه‌ای می‌گردی؟"
            emptyState="با این کلمه چیزی پیدا نشد."
            noun="تجربه"
          />
        ) : (
          <p className="empty">هنوز تجربه‌ای ثبت نشده است.</p>
        )}
      </section>
    </>
  )
}
