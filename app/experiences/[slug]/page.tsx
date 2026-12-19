import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Prose } from '@/components/Prose'
import { ShareActions } from '@/components/ShareActions'
import { getConceptsInText } from '@/lib/concepts'
import { getExperience, getExperienceSlugs } from '@/lib/experiences'
import { mediaKindLabels } from '@/lib/media-types'
import { formatDate } from '@/lib/posts'

interface ExperiencePageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getExperienceSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params
  const experience = getExperience(slug)
  if (!experience) return {}
  return {
    title: experience.title,
    description: experience.summary,
    openGraph: {
      title: experience.title,
      description: experience.summary,
      type: 'article'
    }
  }
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { slug } = await params
  const experience = getExperience(slug)
  if (!experience) notFound()

  const mentioned = getConceptsInText(`${experience.title}\n${experience.content}`)

  return (
    <article className="article glass">
      <Link className="article__back" href="/experiences">
        → همهٔ تجربه‌ها
      </Link>

      <span className="concept-card__badge" data-tone="fuchsia">
        {experience.kind ?? mediaKindLabels[experience.media]}
      </span>

      <h1 className="article__title">{experience.title}</h1>

      {experience.summary ? <p className="concept-lede">{experience.summary}</p> : null}

      <div className="article__meta">
        <time dateTime={experience.date.toISOString()}>{formatDate(experience.date)}</time>
        {experience.tags.length > 0 ? (
          <>
            <span aria-hidden>·</span>
            <span>{experience.tags.map((tag) => `#${tag}`).join('  ')}</span>
          </>
        ) : null}
      </div>

      {experience.image ? (
        <figure className="concept-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={experience.image} alt={experience.imageAlt ?? experience.title} />
          {experience.imageAlt ? <figcaption>{experience.imageAlt}</figcaption> : null}
        </figure>
      ) : null}

      {experience.video ? (
        <div className="experience-video">
          <video controls preload="metadata" src={experience.video} playsInline>
            مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
          </video>
        </div>
      ) : null}

      {experience.audio ? (
        <div className="concept-audio">
          {experience.audioTitle ? (
            <p className="concept-audio__title">{experience.audioTitle}</p>
          ) : null}
          <audio controls preload="metadata" src={experience.audio} dir="ltr">
            مرورگر شما از پخش صدا پشتیبانی نمی‌کند.
          </audio>
        </div>
      ) : null}

      <Prose content={experience.content} />

      <ShareActions title={experience.title} path={`/experiences/${experience.slug}`} />

      {experience.link ? (
        <p className="experience-link">
          <a className="btn btn--glass" href={experience.link} target="_blank" rel="noreferrer noopener">
            {experience.linkLabel ?? 'دیدن پیوند'} ↗
          </a>
        </p>
      ) : null}

      {mentioned.length > 0 ? (
        <aside className="article-concepts" aria-label="مفاهیم این تجربه">
          <span className="article-concepts__label">مفاهیم این تجربه:</span>
          {mentioned.map((concept) => (
            <Link key={concept.slug} href={`/concepts/${concept.slug}`}>
              {concept.title}
            </Link>
          ))}
        </aside>
      ) : null}
    </article>
  )
}
