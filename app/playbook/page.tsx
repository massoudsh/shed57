import type { Metadata } from 'next'
import Link from 'next/link'
import { CollectionExplorer } from '@/components/CollectionExplorer'
import type { CollectionItem } from '@/components/CollectionCard'
import { annualVote, charterCategories } from '@/lib/charter'
import { charterGames } from '@/lib/charter-games'
import { faDigits, formatDate } from '@/lib/format'
import { getAllPlaybooks } from '@/lib/playbooks'
import { categoryLabels, statusLabels } from '@/lib/playbook-types'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'دفترچهٔ زندگی',
  description:
    'دفترچه‌ها، دستورالعمل‌ها و فرآیندهای خودکاری که در زندگی به مرور یاد گرفته‌ام.',
  path: '/playbook'
})

export default function PlaybookPage() {
  const playbooks = getAllPlaybooks()
  const principleCount = charterCategories.reduce(
    (total, category) => total + category.principles.length,
    0
  )

  const items: CollectionItem[] = playbooks.map((playbook) => ({
    slug: playbook.slug,
    href: `/playbook/${playbook.slug}`,
    title: playbook.title,
    summary: playbook.summary,
    badge: categoryLabels[playbook.category],
    badgeTone: 'mint',
    filterKey: playbook.category,
    dateLabel: formatDate(playbook.date),
    dateISO: playbook.date.toISOString(),
    tags: playbook.tags,
    image: playbook.image,
    imageAlt: playbook.imageAlt,
    meta:
      playbook.stepCount > 0
        ? `${faDigits(playbook.stepCount)} ${playbook.stepLabel}`
        : statusLabels[playbook.status]
  }))

  return (
    <>
      <header className="page-head">
        <h1 className="page-head__title">دفترچهٔ زندگی</h1>
        <p className="page-head__lede">
          چیزهایی که سال‌ها طول کشید یاد بگیرم و حالا سعی می‌کنم کوتاه‌تر و تکرارپذیرترشان
          کنم؛ به زبان روزمره و قدم‌به‌قدم.
        </p>
      </header>

      <section className="playbook-feature glass" aria-labelledby="charter-feature-title">
        <div className="playbook-feature__copy">
          <span className="eyebrow">سند زنده</span>
          <h2 id="charter-feature-title" className="playbook-feature__title">
            مرام‌نامهٔ شرکا
          </h2>
          <p className="playbook-feature__lede">
            چارچوبی برای ساختن و نگه‌داشتن یک رابطهٔ بالغ؛ سندی که در روزهای خوب یادآوری
            می‌کند چرا این‌جاییم و در روزهای سخت می‌گوید چه کارهایی دیگر مجاز نیست.
          </p>
          <p className="playbook-feature__meta">
            <span>{faDigits(principleCount)} اصل</span>
            <span aria-hidden="true">·</span>
            <span>{faDigits(charterCategories.length)} حوزه</span>
            <span aria-hidden="true">·</span>
            <span>{annualVote.label}</span>
            <span aria-hidden="true">·</span>
            <span>بازبینی هر ۶ ماه</span>
            <span aria-hidden="true">·</span>
            <span>{faDigits(charterGames.length)} بازی استراتژیک</span>
          </p>
          <Link className="btn btn--primary" href="/playbook/charter">
            خواندن مرام‌نامه
            <span aria-hidden="true">←</span>
          </Link>
        </div>
      </section>

      <section className="section" aria-label="فهرست دفترچه‌ها">
        {items.length > 0 ? (
          <CollectionExplorer
            items={items}
            filters={[
              { key: 'all', label: 'همه' },
              { key: 'framework', label: categoryLabels.framework },
              { key: 'runbook', label: categoryLabels.runbook },
              { key: 'process', label: categoryLabels.process }
            ]}
            placeholder="دنبال چه دفترچه‌ای می‌گردی؟"
            emptyState="با این کلمه دفترچه‌ای پیدا نشد."
            noun="دفترچه"
            compact
          />
        ) : (
          <p className="empty">هنوز دفترچه‌ای ثبت نشده است.</p>
        )}
      </section>
    </>
  )
}
