import type { Metadata } from 'next'
import { ConceptExplorer } from '@/components/ConceptExplorer'
import type { ConceptCardData } from '@/components/ConceptCard'
import { getAllConcepts } from '@/lib/concepts'
import { formatDate } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'مفاهیم',
  description: 'واژه‌هایی که در نوشته‌ها به کار می‌برم و اینجا کنار هم تعریفشان می‌کنیم.'
}

export default function ConceptsPage() {
  const concepts: ConceptCardData[] = getAllConcepts().map((concept) => ({
    slug: concept.slug,
    title: concept.title,
    summary: concept.summary,
    dateLabel: formatDate(concept.date),
    dateISO: concept.date.toISOString(),
    tags: concept.tags,
    media: concept.media,
    image: concept.image,
    imageAlt: concept.imageAlt
  }))

  return (
    <>
      <header className="page-head">
        <h1 className="page-head__title">مفاهیم</h1>
        <p className="page-head__lede">
          واژه‌هایی که در نوشته‌ها زیاد به کارشان می‌برم، ولی معنی‌شان همیشه روشن نیست. اینجا
          هر مفهوم را با هم می‌سازیم و بازتعریف می‌کنیم — گاهی با چند خط متن، گاهی با یک تصویر،
          گاهی با یک قطعهٔ صدا.
        </p>
      </header>

      <section className="section" aria-label="فهرست مفاهیم">
        {concepts.length > 0 ? (
          <ConceptExplorer concepts={concepts} />
        ) : (
          <p className="empty">هنوز مفهومی ثبت نشده است.</p>
        )}
      </section>
    </>
  )
}
