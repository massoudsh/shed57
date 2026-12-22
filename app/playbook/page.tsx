import type { Metadata } from 'next'
import { CollectionExplorer } from '@/components/CollectionExplorer'
import type { CollectionItem } from '@/components/CollectionCard'
import { faDigits, formatDate } from '@/lib/format'
import { getAllPlaybooks } from '@/lib/playbooks'
import { categoryLabels, statusLabels } from '@/lib/playbook-types'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'پلی‌بوک زندگی',
  description:
    'پلی‌بوک‌ها، ران‌بوک‌ها و فرآیندهای خودکاری که در زندگی به مرور یاد گرفته‌ام.',
  path: '/playbook'
})

export default function PlaybookPage() {
  const playbooks = getAllPlaybooks()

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
        <span className="eyebrow">چارچوب و اجرا</span>
        <h1 className="page-head__title">پلی‌بوک زندگی</h1>
        <p className="page-head__lede">
          چیزهایی که سال‌ها طول کشید یاد بگیرم و حالا سعی می‌کنم کوتاه‌تر و تکرارپذیرترشان
          کنم: چارچوب‌های فکر کردن، ران‌بوک‌های اجرا، و فرآیندهایی که خودکار شده‌اند تا
          انرژی جای تصمیم‌های تکراری صرف نشود.
        </p>
      </header>

      <section className="section" aria-label="فهرست پلی‌بوک‌ها">
        {items.length > 0 ? (
          <CollectionExplorer
            items={items}
            filters={[
              { key: 'all', label: 'همه' },
              { key: 'framework', label: categoryLabels.framework },
              { key: 'runbook', label: categoryLabels.runbook },
              { key: 'process', label: categoryLabels.process }
            ]}
            placeholder="دنبال چه پلی‌بوکی می‌گردی؟"
            emptyState="با این کلمه چیزی پیدا نشد."
            noun="پلی‌بوک"
          />
        ) : (
          <p className="empty">هنوز پلی‌بوکی ثبت نشده است.</p>
        )}
      </section>
    </>
  )
}
