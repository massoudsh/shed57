import type { Metadata } from 'next'
import { SearchClient, type SearchKindFilter } from '@/components/SearchClient'
import { pageMetadata } from '@/lib/seo'
import { searchKinds, type SearchKind } from '@/lib/search-types'

export const metadata: Metadata = pageMetadata({
  title: 'جست‌وجو',
  description: 'جست‌وجوی زنده در نوشته‌ها، تجربه‌ها، مفاهیم، پلی‌بوک‌ها و معماری‌های سوله ۵۷.',
  path: '/search'
})

interface SearchPageProps {
  searchParams: Promise<{ q?: string | string[]; kind?: string | string[] }>
}

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value ?? '').trim()
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q, kind } = await searchParams
  const initialQuery = first(q).slice(0, 100)
  const requestedKind = first(kind)
  const initialKind: SearchKindFilter = (searchKinds as string[]).includes(requestedKind)
    ? (requestedKind as SearchKind)
    : 'all'

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">جست‌وجو</span>
        <h1 className="page-head__title">چه چیزی را دنبال می‌کنی؟</h1>
        <p className="page-head__lede">
          یک عبارت بنویس؛ هم‌زمان در نوشته‌ها، تجربه‌ها، مفاهیم، پلی‌بوک‌ها و معماری‌ها
          می‌گردد. «ي» و «ی» یکی حساب می‌شوند و نتیجه همان‌طور که تایپ می‌کنی به‌روز می‌شود.
        </p>
      </header>

      <section className="section" aria-label="جست‌وجو">
        <SearchClient initialQuery={initialQuery} initialKind={initialKind} />
      </section>
    </>
  )
}
