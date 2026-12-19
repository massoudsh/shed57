import type { Metadata } from 'next'
import { SearchClient } from '@/components/SearchClient'

export const metadata: Metadata = {
  title: 'جست‌وجو',
  description: 'جست‌وجوی زنده در نوشته‌ها، مفاهیم، تجربه‌ها و پلی‌بوک‌های سوله ۵۷.'
}

interface SearchPageProps {
  searchParams: Promise<{ q?: string | string[] }>
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q } = await searchParams
  const initialQuery = (Array.isArray(q) ? q[0] : q ?? '').slice(0, 100)

  return (
    <>
      <header className="page-head">
        <h1 className="page-head__title">جست‌وجو</h1>
        <p className="page-head__lede">
          یک عبارت بنویس؛ هم‌زمان در نوشته‌ها، مفاهیم، تجربه‌ها و پلی‌بوک‌ها می‌گردد. «ي» و
          «ی» یکی حساب می‌شوند و نتیجه همان‌طور که تایپ می‌کنی به‌روز می‌شود.
        </p>
      </header>

      <section className="section" aria-label="جست‌وجو">
        <SearchClient initialQuery={initialQuery} />
      </section>
    </>
  )
}
