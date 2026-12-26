import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArticleHead, MetaDot, TagList } from '@/components/ArticleHead'
import { ArchitectureGallery } from '@/components/ArchitectureGallery'
import { ConceptStory } from '@/components/ConceptStory'
import { Prose } from '@/components/Prose'
import { ShareActions } from '@/components/ShareActions'
import {
  getConcept,
  getConceptSlugs,
  getPostsMentioningConcept,
  mediaLabels
} from '@/lib/concepts'
import { faDigits, formatDate, formatReadingTime } from '@/lib/format'
import { pageMetadata } from '@/lib/seo'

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
  const images = concept.cover
    ? [{ url: concept.cover, alt: concept.coverAlt ?? concept.title }]
    : undefined
  return pageMetadata({
    title: concept.title,
    description: concept.summary || `تعریف مفهوم ${concept.title}`,
    path: `/concepts/${concept.slug}`,
    type: 'article',
    publishedTime: concept.date.toISOString(),
    images
  })
}

export default async function ConceptPage({ params }: ConceptPageProps) {
  const { slug } = await params
  const concept = getConcept(slug)
  if (!concept) notFound()

  const posts = getPostsMentioningConcept(concept)
  const [beforeGallery, ...afterGalleryParts] = concept.content.split(/<!--\s*gallery\s*-->/i)
  const afterGallery = afterGalleryParts.join('')
  const hasMarker = afterGalleryParts.length > 0

  return (
    <article className="article">
      <ArticleHead
        backHref="/concepts"
        backLabel="همهٔ مفاهیم"
        kicker={
          <span className="badge" data-tone="orchid">
            {mediaLabels[concept.media]}
          </span>
        }
        title={concept.title}
        lede={concept.summary || undefined}
        meta={
          <>
            <time dateTime={concept.date.toISOString()}>{formatDate(concept.date)}</time>
            {concept.galleryCount > 0 ? (
              <>
                <MetaDot />
                <span>{faDigits(concept.galleryCount)} قاب</span>
              </>
            ) : null}
            {concept.tags.length > 0 ? (
              <>
                <MetaDot />
                <TagList tags={concept.tags} />
              </>
            ) : null}
          </>
        }
      />

      <div className="article__body glass">
        {concept.image ? (
          <figure className="article-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={concept.image} alt={concept.imageAlt ?? concept.title} />
            {concept.imageAlt ? <figcaption>{concept.imageAlt}</figcaption> : null}
          </figure>
        ) : null}

        {concept.story.length > 0 ? (
          <ConceptStory
            title={concept.storyTitle}
            kicker={concept.storyKicker}
            beats={concept.story}
          />
        ) : null}

        {concept.audio ? (
          <div className="article-audio">
            {concept.audioTitle ? (
              <p className="article-audio__title">{concept.audioTitle}</p>
            ) : null}
            <audio controls preload="metadata" src={concept.audio} dir="ltr">
              مرورگر شما از پخش صدا پشتیبانی نمی‌کند.
            </audio>
          </div>
        ) : null}

        {hasMarker ? (
          <>
            <Prose content={beforeGallery} />
            <ArchitectureGallery title={concept.galleryTitle} images={concept.gallery} />
            <Prose content={afterGallery} />
          </>
        ) : (
          <>
            <Prose content={concept.content} />
            <ArchitectureGallery title={concept.galleryTitle} images={concept.gallery} />
          </>
        )}

        <ShareActions title={concept.title} path={`/concepts/${concept.slug}`} />

        {posts.length > 0 ? (
          <section className="related-list" aria-labelledby="related-posts">
            <h2 id="related-posts" className="related-list__title">
              این مفهوم در نوشته‌ها
            </h2>
            <ul className="related-list__items">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  <span className="related-list__meta">
                    {formatDate(post.date)} · {formatReadingTime(post.readingMinutes)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </article>
  )
}
