import type { Metadata } from 'next'
import { CollectionExplorer } from '@/components/CollectionExplorer'
import type { CollectionItem } from '@/components/CollectionCard'
import { ConceptStoriesRail, type ConceptStoryItem } from '@/components/ConceptStoriesRail'
import { getAllConcepts, mediaLabels, type ConceptMedia } from '@/lib/concepts'
import { faDigits, formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'
import type { Tone } from '@/lib/search-types'

export const metadata: Metadata = pageMetadata({
  title: 'مفاهیم',
  description: 'واژه‌هایی که در نوشته‌ها به کار می‌برم و اینجا کنار هم تعریفشان می‌کنیم.',
  path: '/concepts'
})

const mediaOrder: ConceptMedia[] = ['text', 'image', 'audio', 'mixed']

const mediaTones: Record<ConceptMedia, Tone> = {
  text: 'violet',
  image: 'orchid',
  audio: 'peach',
  mixed: 'mint'
}

export default function ConceptsPage() {
  const concepts = getAllConcepts()

  const items: CollectionItem[] = concepts.map((concept) => ({
    slug: concept.slug,
    href: `/concepts/${concept.slug}`,
    title: concept.title,
    summary: concept.summary,
    badge: mediaLabels[concept.media],
    badgeTone: mediaTones[concept.media],
    filterKey: concept.media,
    dateLabel: formatDate(concept.date),
    dateISO: concept.date.toISOString(),
    tags: concept.tags,
    image: concept.cover,
    imageAlt: concept.coverAlt,
    meta: concept.galleryCount > 0 ? `${faDigits(concept.galleryCount)} قاب` : undefined
  }))

  const storyItems: ConceptStoryItem[] = concepts
    .filter((concept) => concept.storyCount > 0 && concept.cover)
    .map((concept) => ({
      slug: concept.slug,
      title: concept.title,
      href: `/concepts/${concept.slug}#story`,
      image: concept.cover as string,
      imageAlt: concept.coverAlt,
      kicker: concept.storyKicker,
      beats: concept.storyCount
    }))

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">واژه‌نامه</span>
        <h1 className="page-head__title">مفاهیم</h1>
        <p className="page-head__lede">
          واژه‌هایی که در نوشته‌ها زیاد به کارشان می‌برم، ولی معنی‌شان همیشه روشن نیست. اینجا
          هر مفهوم را با هم می‌سازیم و بازتعریف می‌کنیم.
        </p>
      </header>

      <ConceptStoriesRail items={storyItems} />

      <section className="section" aria-label="فهرست مفاهیم">
        {items.length > 0 ? (
          <CollectionExplorer
            items={items}
            filters={[
              { key: 'all', label: 'همه' },
              ...mediaOrder.map((key) => ({ key, label: mediaLabels[key] }))
            ]}
            placeholder="دنبال چه مفهومی می‌گردی؟"
            emptyState="چیزی با این نام پیدا نشد — شاید وقتش رسیده خودت تعریفش کنی."
            noun="مفهوم"
          />
        ) : (
          <p className="empty">هنوز مفهومی ثبت نشده است.</p>
        )}
      </section>
    </>
  )
}
