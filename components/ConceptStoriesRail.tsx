import Link from 'next/link'
import { faDigits } from '@/lib/persian'

export interface ConceptStoryItem {
  slug: string
  title: string
  href: string
  image: string
  imageAlt?: string
  kicker?: string
  beats: number
}

interface ConceptStoriesRailProps {
  items: ConceptStoryItem[]
}

/** Instagram-style story bubbles: one ring per concept narrative. */
export function ConceptStoriesRail({ items }: ConceptStoriesRailProps) {
  if (items.length === 0) return null

  return (
    <section className="concept-stories" aria-labelledby="concept-stories-title">
      <div className="concept-stories__head">
        <span className="eyebrow">استوری‌ها</span>
        <h2 id="concept-stories-title" className="concept-stories__title">
          هر مفهوم، یک روایت کوتاه
        </h2>
        <p className="concept-stories__lede">
          روی هر تصویر بزن تا قصهٔ چند پرده‌ای همان مفهوم را ورق بزنی — از پردهٔ اول تا
          جایی که تعریف سر جایش می‌نشیند.
        </p>
      </div>

      <ol className="concept-stories__rail">
        {items.map((item) => (
          <li key={item.slug} className="concept-stories__item">
            <Link href={item.href} className="story-bubble">
              <span className="story-bubble__ring">
                <span className="story-bubble__frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.imageAlt ?? item.title} loading="lazy" />
                </span>
              </span>
              <span className="story-bubble__title">{item.title}</span>
              <span className="story-bubble__kicker">
                {item.kicker ?? 'روایت کوتاه'} · {faDigits(item.beats)} پرده
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
