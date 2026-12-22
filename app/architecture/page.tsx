import type { Metadata } from 'next'
import { CollectionExplorer } from '@/components/CollectionExplorer'
import type { CollectionItem } from '@/components/CollectionCard'
import { architectureCategoryLabels } from '@/lib/architecture-types'
import { getAllArchitectures } from '@/lib/architectures'
import { faDigits, formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'معماری',
  description:
    'معماری‌هایی که دوست دارم؛ از بتنِ عریانِ بروتالیسم تا آرامشِ گرمِ ژاپندی، با عکس و توضیح.',
  path: '/architecture'
})

export default function ArchitecturePage() {
  const architectures = getAllArchitectures()

  const items: CollectionItem[] = architectures.map((architecture) => ({
    slug: architecture.slug,
    href: `/architecture/${architecture.slug}`,
    title: architecture.title,
    summary: architecture.summary,
    badge: architectureCategoryLabels[architecture.category],
    badgeTone: 'peach',
    filterKey: architecture.category,
    dateLabel: formatDate(architecture.date),
    dateISO: architecture.date.toISOString(),
    tags: architecture.tags,
    image: architecture.image,
    imageAlt: architecture.imageAlt,
    meta:
      architecture.galleryCount > 0
        ? `${faDigits(architecture.galleryCount)} قاب`
        : architecture.duration
  }))

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">سلیقه و فضا</span>
        <h1 className="page-head__title">معماری</h1>
        <p className="page-head__lede">
          معماری برای من فقط ساختمان نیست؛ بخشی از حافظه و سلیقه است. اینجا معماری‌ها و
          فضاهایی را که دوست دارم نگه می‌دارم: از بتنِ عریان و سنگینِ بروتالیسم تا آرامشِ
          چوبی و گرمِ ژاپندی، با عکس و توضیحِ اینکه چرا هر کدام برایم جذاب‌اند.
        </p>
      </header>

      <section className="section" aria-label="فهرست معماری‌ها">
        {items.length > 0 ? (
          <CollectionExplorer
            items={items}
            filters={[
              { key: 'all', label: 'همه' },
              { key: 'style', label: architectureCategoryLabels.style },
              { key: 'interior', label: architectureCategoryLabels.interior }
            ]}
            placeholder="دنبال چه معماری‌ای می‌گردی؟"
            emptyState="با این کلمه چیزی پیدا نشد."
            noun="معماری"
          />
        ) : (
          <p className="empty">هنوز معماری‌ای ثبت نشده است.</p>
        )}
      </section>
    </>
  )
}
