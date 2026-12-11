import type { Metadata } from 'next'
import { CollectionExplorer } from '@/components/CollectionExplorer'
import type { CollectionItem } from '@/components/CollectionCard'
import { getAllPlaybooks } from '@/lib/playbooks'
import { categoryLabels, statusLabels } from '@/lib/playbook-types'
import { formatDate } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'پلی‌بوک زندگی',
  description:
    'پلی‌بوک‌ها، ران‌بوک‌ها و فرآیندهای خودکاری که در زندگی به مرور یاد گرفته‌ام.'
}

export default function PlaybookPage() {
  const playbooks = getAllPlaybooks()

  const items: CollectionItem[] = playbooks.map((playbook) => ({
    slug: playbook.slug,
    href: `/playbook/${playbook.slug}`,
    title: playbook.title,
    summary: playbook.summary,
    badge: categoryLabels[playbook.category],
    badgeTone: 'violet',
    filterKey: playbook.category,
    dateLabel: formatDate(playbook.date),
    dateISO: playbook.date.toISOString(),
    tags: playbook.tags,
    meta:
      playbook.stepCount > 0
        ? `${String(playbook.stepCount).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)])} قدم`
        : statusLabels[playbook.status]
  }))

  return (
    <>
      <header className="page-head">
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
            placeholder="دنبال چه ران‌بوکی می‌گردی؟"
            emptyState="با این کلمه چیزی پیدا نشد."
            noun="پلی‌بوک"
          />
        ) : (
          <p className="empty">
            هنوز پلی‌بوکی ثبت نشده — اولین ران‌بوک را در <code>content/playbook</code> بنویس.
          </p>
        )}
      </section>
    </>
  )
}
