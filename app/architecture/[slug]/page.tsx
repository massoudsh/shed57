import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArchitectureGallery } from '@/components/ArchitectureGallery'
import { ArticleHead, MetaDot, TagList } from '@/components/ArticleHead'
import { Prose } from '@/components/Prose'
import { ShareActions } from '@/components/ShareActions'
import { architectureCategoryLabels } from '@/lib/architecture-types'
import { GALLERY_MARKER, getArchitecture, getArchitectureSlugs } from '@/lib/architectures'
import { getConceptsInText } from '@/lib/concepts'
import { formatDate } from '@/lib/format'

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
  return {
    title: architecture.title,
    description: architecture.summary,
    openGraph: {
      title: architecture.title,
      description: architecture.summary,
      type: 'article',
      images: architecture.image
        ? [{ url: architecture.image, alt: architecture.imageAlt ?? architecture.title }]
        : undefined
    }
  }
}

export default async function ArchitectureDetailPage({ params }: ArchitecturePageProps) {
  const { slug } = await params
  const architecture = getArchitecture(slug)
  if (!architecture) notFound()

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
                <span>گالری تصاویر</span>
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
          <aside className="article-concepts" aria-label="مفاهیم این مطلب">
            <span className="article-concepts__label">مفاهیم این مطلب</span>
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
