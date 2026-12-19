import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Prose } from '@/components/Prose'
import { ShareActions } from '@/components/ShareActions'
import {
  getConcept,
  getConceptSlugs,
  getPostsMentioningConcept,
  mediaLabels
} from '@/lib/concepts'
import { formatDate, formatReadingTime } from '@/lib/posts'

interface ConceptPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getConceptSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ConceptPageProps): Promise<Metadata> {
  const { slug } = await params
  const concept = getConcept(slug)
  if (!concept) return {}
  return {
    title: concept.title,
    description: concept.summary || `تعریف مفهوم ${concept.title}`
  }
}

export default async function ConceptPage({ params }: ConceptPageProps) {
  const { slug } = await params
  const concept = getConcept(slug)
  if (!concept) notFound()

  const posts = getPostsMentioningConcept(concept)

  return (
    <article className="article glass">
      <Link className="article__back" href="/concepts">
        → همهٔ مفاهیم
      </Link>

      <span className="concept-card__badge">{mediaLabels[concept.media]}</span>

      <h1 className="article__title">{concept.title}</h1>

      {concept.summary ? <p className="concept-lede">{concept.summary}</p> : null}

      <div className="article__meta">
        <time dateTime={concept.date.toISOString()}>{formatDate(concept.date)}</time>
        {concept.tags.length > 0 ? (
          <>
            <span aria-hidden>·</span>
            <span>{concept.tags.map((tag) => `#${tag}`).join('  ')}</span>
          </>
        ) : null}
      </div>

      {concept.image ? (
        <figure className="concept-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={concept.image} alt={concept.imageAlt ?? concept.title} />
          {concept.imageAlt ? <figcaption>{concept.imageAlt}</figcaption> : null}
        </figure>
      ) : null}

      {concept.audio ? (
        <div className="concept-audio">
          {concept.audioTitle ? <p className="concept-audio__title">{concept.audioTitle}</p> : null}
          <audio controls preload="metadata" src={concept.audio} dir="ltr">
            مرورگر شما از پخش صدا پشتیبانی نمی‌کند.
          </audio>
        </div>
      ) : null}

      <Prose content={concept.content} />

      <ShareActions title={concept.title} path={`/concepts/${concept.slug}`} />

      {posts.length > 0 ? (
        <section className="concept-related" aria-labelledby="related-posts">
          <h2 id="related-posts" className="concept-related__title">
            این مفهوم در نوشته‌ها
          </h2>
          <ul className="concept-related__list">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                <span className="concept-related__meta">
                  {formatDate(post.date)} · {formatReadingTime(post.readingMinutes)}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  )
}
