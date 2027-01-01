import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArchitectureGallery } from '@/components/ArchitectureGallery'
import { ArticleHead, MetaDot, TagList } from '@/components/ArticleHead'
import { Prose } from '@/components/Prose'
import { ShareActions } from '@/components/ShareActions'
import { architectureCategoryLabels } from '@/lib/architecture-types'
import {
  GALLERY_MARKER,
  extractMarkdownImages,
  getArchitecture,
  getArchitectureSlugs
} from '@/lib/architectures'
import { getConceptsInText } from '@/lib/concepts'
import { faDigits, formatDate } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'

interface ArchitecturePageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getArchitectureSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ArchitecturePageProps): Promise<Metadata> {
  const { slug } = await params
  const architecture = getArchitecture(slug)
  if (!architecture) return {}
  return pageMetadata({
    title: architecture.title,
    description: architecture.summary,
    path: `/architecture/${architecture.slug}`,
    type: 'article',
    publishedTime: architecture.date.toISOString(),
    images: architecture.image
      ? [{ url: architecture.image, alt: architecture.imageAlt ?? architecture.title }]
      : undefined
  })
}

export default async function ArchitectureDetailPage({ params }: ArchitecturePageProps) {
  const { slug } = await params
  const architecture = getArchitecture(slug)
  if (!architecture) notFound()

  if (architecture.mediaOnly) {
    const media = [
      ...(architecture.image
        ? [{ src: architecture.image, alt: architecture.imageAlt ?? architecture.title }]
        : []),
      ...architecture.gallery.map((item) => ({ src: item.src, alt: item.title })),
      ...extractMarkdownImages(architecture.content)
    ]

    return (
      <article className="article article--media-only">
        <div className="article__body glass media-stack">
          {media.map((item, index) => (
            <figure key={`${item.src}-${index}`} className="article-figure media-stack__item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} alt={item.alt} loading={index === 0 ? undefined : 'lazy'} />
            </figure>
          ))}
        </div>
      </article>
    )
  }

  const mentioned = getConceptsInText(`${architecture.title}\n${architecture.content}`)

  const parts = architecture.content.split(GALLERY_MARKER)
  const hasMarker = parts.length > 1
  const beforeGallery = parts[0]
  const afterGallery = parts.slice(1).join('')

  return (
    <article className="article">
      <ArticleHead
        backHref="/architecture"
        backLabel="معماری"
        kicker={
          <>
            <span className="badge" data-tone="peach">
              {architectureCategoryLabels[architecture.category]}
            </span>
            {architecture.duration ? (
              <span className="status-pill">{architecture.duration}</span>
            ) : null}
          </>
        }
        title={architecture.title}
        lede={architecture.summary || undefined}
        meta={
          <>
            <time dateTime={architecture.date.toISOString()}>
              {formatDate(architecture.date)}
            </time>
            {architecture.galleryCount > 0 ? (
              <>
                <MetaDot />
                <span>{faDigits(architecture.galleryCount)} قاب</span>
              </>
            ) : null}
            {architecture.tags.length > 0 ? (
              <>
                <MetaDot />
                <TagList tags={architecture.tags} />
              </>
            ) : null}
          </>
        }
      />

      <div className="article__body glass">
        {architecture.image ? (
          <figure className="article-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={architecture.image} alt={architecture.imageAlt ?? architecture.title} />
            {architecture.imageAlt || architecture.imageCredit ? (
              <figcaption>
                {architecture.imageAlt}
                {architecture.imageCredit ? (
                  <>
                    {architecture.imageAlt ? ' · ' : null}
                    {architecture.imageCreditUrl ? (
                      <a
                        href={architecture.imageCreditUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {architecture.imageCredit}
                      </a>
                    ) : (
                      architecture.imageCredit
                    )}
                  </>
                ) : null}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        {hasMarker ? (
          <>
            <Prose content={beforeGallery} />
            <ArchitectureGallery
              title={architecture.galleryTitle}
              images={architecture.gallery}
            />
            <Prose content={afterGallery} />
          </>
        ) : (
          <>
            <Prose content={architecture.content} />
            <ArchitectureGallery
              title={architecture.galleryTitle}
              images={architecture.gallery}
            />
          </>
        )}

        <ShareActions title={architecture.title} path={`/architecture/${architecture.slug}`} />

        {mentioned.length > 0 ? (
          <aside className="article-concepts" aria-label="مفاهیم این معماری">
            <span className="article-concepts__label">مفاهیم این معماری</span>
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
