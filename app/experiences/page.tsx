import type { Metadata } from 'next'
import { CollectionExplorer } from '@/components/CollectionExplorer'
import type { CollectionItem } from '@/components/CollectionCard'
import { getAllExperiences } from '@/lib/experiences'
import { mediaKindLabels, type MediaKind } from '@/lib/media-types'
import { formatDate } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'تجربه‌ها',
  description: 'تجربه‌های زیسته — هر کدام در قالبی که با آن جور بوده: متن، تصویر، صدا یا ویدیو.'
}

const tones: Array<{ key: string; label: string }> = [
  { key: 'text', label: mediaKindLabels.text },
  { key: 'image', label: mediaKindLabels.image },
  { key: 'audio', label: mediaKindLabels.audio },
  { key: 'video', label: mediaKindLabels.video },
  { key: 'mixed', label: mediaKindLabels.mixed }
]

export default function ExperiencesPage() {
  const experiences = getAllExperiences()

  const items: CollectionItem[] = experiences.map((experience) => ({
    slug: experience.slug,
    href: `/experiences/${experience.slug}`,
    title: experience.title,
    summary: experience.summary,
    badge: experience.kind ?? mediaKindLabels[experience.media],
    badgeTone: 'fuchsia',
    filterKey: experience.media,
    dateLabel: formatDate(experience.date),
    dateISO: experience.date.toISOString(),
    tags: experience.tags,
    image: experience.image,
    imageAlt: experience.imageAlt
  }))

  return (
    <>
      <header className="page-head">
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
            filters={[{ key: 'all', label: 'همه' }, ...tones]}
            placeholder="دنبال چه تجربه‌ای می‌گردی؟"
            emptyState="با این کلمه چیزی پیدا نشد."
            noun="تجربه"
          />
        ) : (
          <p className="empty">
            هنوز تجربه‌ای ثبت نشده — اولین تجربه را در{' '}
            <code>content/experiences</code> بنویس.
          </p>
        )}
      </section>
    </>
  )
}
