import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleHead, MetaDot, TagList } from '@/components/ArticleHead'
import { ArchitectureGallery } from '@/components/ArchitectureGallery'
import { Prose } from '@/components/Prose'
import { ShareActions } from '@/components/ShareActions'
import { getConceptsInText } from '@/lib/concepts'
import { getExperience, getExperienceSlugs } from '@/lib/experiences'
import { faDigits, formatDate } from '@/lib/format'
import { mediaKindLabels } from '@/lib/media-types'
import { pageMetadata } from '@/lib/seo'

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
  const images = experience.cover
    ? [{ url: experience.cover, alt: experience.coverAlt ?? experience.title }]
    : undefined
  return pageMetadata({
    title: experience.title,
    description: experience.summary,
    path: `/experiences/${experience.slug}`,
    type: 'article',
    publishedTime: experience.date.toISOString(),
    images
  })
}

export default async function ExperiencePage({ params }: ExperiencePageProps) {
  const { slug } = await params
  const experience = getExperience(slug)
  if (!experience) notFound()

  const mentioned = getConceptsInText(`${experience.title}\n${experience.content}`)
  const mediaLabel = mediaKindLabels[experience.media]
  const [beforeGallery, ...afterGalleryParts] = experience.content.split(/<!--\s*gallery\s*-->/i)
  const afterGallery = afterGalleryParts.join('')
  const hasMarker = afterGalleryParts.length > 0

  return (
    <article className="article">
      <ArticleHead
        backHref="/experiences"
        backLabel="همهٔ تجربه‌ها"
        kicker={
          <>
            <span className="badge" data-tone="peach">
              {experience.kind ?? mediaLabel}
            </span>
            {experience.kind && experience.kind !== mediaLabel ? (
              <span className="status-pill">{mediaLabel}</span>
            ) : null}
          </>
        }
        title={experience.title}
        lede={experience.summary || undefined}
        meta={
          <>
            <time dateTime={experience.date.toISOString()}>{formatDate(experience.date)}</time>
            {experience.galleryCount > 0 ? (
              <>
                <MetaDot />
                <span>{faDigits(experience.galleryCount)} قاب</span>
              </>
            ) : null}
            {experience.tags.length > 0 ? (
              <>
                <MetaDot />
                <TagList tags={experience.tags} />
              </>
            ) : null}
          </>
        }
      />

      <div className="article__body glass">
        {experience.image ? (
          <figure className="article-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={experience.image} alt={experience.imageAlt ?? experience.title} />
            {experience.imageAlt ? <figcaption>{experience.imageAlt}</figcaption> : null}
          </figure>
        ) : null}

        {experience.video ? (
          <div className="article-video">
            <video controls preload="metadata" src={experience.video} playsInline>
              مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
            </video>
          </div>
        ) : null}

        {experience.audio ? (
          <div className="article-audio">
            {experience.audioTitle ? (
              <p className="article-audio__title">{experience.audioTitle}</p>
            ) : null}
            <audio controls preload="metadata" src={experience.audio} dir="ltr">
              مرورگر شما از پخش صدا پشتیبانی نمی‌کند.
            </audio>
          </div>
        ) : null}

        {hasMarker ? (
          <>
            <Prose content={beforeGallery} />
            <ArchitectureGallery title={experience.galleryTitle} images={experience.gallery} />
            <Prose content={afterGallery} />
          </>
        ) : (
          <>
            <Prose content={experience.content} />
            <ArchitectureGallery title={experience.galleryTitle} images={experience.gallery} />
          </>
        )}

        {experience.link ? (
          <p className="article-link">
            <a
              className="btn btn--glass"
              href={experience.link}
              target="_blank"
              rel="noreferrer noopener"
            >
              {experience.linkLabel ?? 'دیدن پیوند'}
              <span aria-hidden="true">↗</span>
            </a>
          </p>
        ) : null}

        <ShareActions title={experience.title} path={`/experiences/${experience.slug}`} />

        {mentioned.length > 0 ? (
          <aside className="article-concepts" aria-label="مفاهیم این تجربه">
            <span className="article-concepts__label">مفاهیم این تجربه</span>
            <div className="article-concepts__links">
              {mentioned.map((concept) => (
                <Link key={concept.slug} className="pill-link" href={`/concepts/${concept.slug}`}>
                  {concept.title}
                </Link>
              ))}
            </div>
          </aside>
        ) : null}
      </div>
    </article>
  )
}
