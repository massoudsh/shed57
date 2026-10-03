import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/SiteShell'
import { authorDisplayName, getAllAuthors } from '@/lib/authors'

export const metadata: Metadata = {
  title: 'نویسنده‌ها',
  description: 'نویسنده‌های سوله ۵۷'
}

export default function WritersPage() {
  const writers = getAllAuthors()
  const isRTL = true

  return (
    <SiteShell lang="fa">
      <section className="page-media-hero trippy-liquid">
        <div>
          <p className="home-eyebrow">{isRTL ? 'صداهای سوله ۵۷' : 'Voices of Shed 57'}</p>
          <h2>{isRTL ? 'نویسنده‌ها' : 'Writers'}</h2>
          <p>سوله ۵۷ چند نویسنده دارد؛ هر کدام با لحن و مسیر خود.</p>
        </div>
      </section>

      <ul className="writers-grid mt-8 grid list-none gap-5 p-0 md:grid-cols-2" role="list">
        {writers.map((writer) => {
          const display = authorDisplayName(writer, 'fa')
          const bio = writer.bioFa || writer.bio
          const roleLabel = writer.role === 'founder' ? 'بنیان‌گذار' : 'نویسنده'
          return (
            <li key={writer.slug} className="writer-card card-surface trippy-liquid p-5">
              <Link href={`/writers/${writer.slug}`} className="grid gap-2 no-underline text-inherit">
                <p className="home-eyebrow">{roleLabel}</p>
                <h2 className="m-0 text-xl font-extrabold text-foreground">{display}</h2>
                {writer.pronouns ? (
                  <p className="m-0 text-sm opacity-80" dir="ltr">
                    {writer.pronouns}
                  </p>
                ) : null}
                {bio ? <p className="m-0 leading-8 text-muted-foreground">{bio}</p> : null}
              </Link>
            </li>
          )
        })}
      </ul>
    </SiteShell>
  )
}
