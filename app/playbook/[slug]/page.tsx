import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArchitectureGallery } from '@/components/ArchitectureGallery'
import { ArticleHead, MetaDot, TagList } from '@/components/ArticleHead'
import { Prose } from '@/components/Prose'
import { ShareActions } from '@/components/ShareActions'
import { getConceptsInText } from '@/lib/concepts'
import { faDigits, formatDate } from '@/lib/format'
import { GALLERY_MARKER, getPlaybook, getPlaybookSlugs } from '@/lib/playbooks'
import { categoryLabels, pluralStepLabel, statusLabels } from '@/lib/playbook-types'
import { pageMetadata } from '@/lib/seo'

interface PlaybookPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getPlaybookSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PlaybookPageProps): Promise<Metadata> {
  const { slug } = await params
  const playbook = getPlaybook(slug)
  if (!playbook) return {}
  return pageMetadata({
    title: playbook.title,
    description: playbook.summary,
    path: `/playbook/${playbook.slug}`,
    type: 'article',
    publishedTime: playbook.date.toISOString(),
    images: playbook.image
      ? [{ url: playbook.image, alt: playbook.imageAlt ?? playbook.title }]
      : undefined
  })
}

export default async function PlaybookDetailPage({ params }: PlaybookPageProps) {
  const { slug } = await params
  const playbook = getPlaybook(slug)
  if (!playbook) notFound()

  const mentioned = getConceptsInText(`${playbook.title}\n${playbook.content}`)

  const parts = playbook.content.split(GALLERY_MARKER)
  const hasMarker = parts.length > 1
  const beforeGallery = parts[0]
  const afterGallery = parts.slice(1).join('')

  return (
    <article className="article">
      <ArticleHead
        backHref="/playbook"
        backLabel="پلی‌بوک زندگی"
        kicker={
          <>
            <span className="badge" data-tone="mint">
              {categoryLabels[playbook.category]}
            </span>
            <span className="status-pill" data-status={playbook.status}>
              {statusLabels[playbook.status]}
            </span>
            {playbook.duration ? (
              <span className="status-pill">{playbook.duration}</span>
            ) : null}
          </>
        }
        title={playbook.title}
        lede={playbook.summary || undefined}
        meta={
          <>
            <time dateTime={playbook.date.toISOString()}>{formatDate(playbook.date)}</time>
            {playbook.stepCount > 0 ? (
              <>
                <MetaDot />
                <span>
                  {faDigits(playbook.stepCount)} {playbook.stepLabel}
                </span>
              </>
            ) : null}
            {playbook.galleryCount > 0 ? (
              <>
                <MetaDot />
                <span>{faDigits(playbook.galleryCount)} قاب</span>
              </>
            ) : null}
            {playbook.tags.length > 0 ? (
              <>
                <MetaDot />
                <TagList tags={playbook.tags} />
              </>
            ) : null}
          </>
        }
      />

      <div className="article__body glass">
        {playbook.image ? (
          <figure className="article-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={playbook.image} alt={playbook.imageAlt ?? playbook.title} />
            {playbook.imageAlt || playbook.imageCredit ? (
              <figcaption>
                {playbook.imageAlt}
                {playbook.imageCredit ? (
                  <>
                    {playbook.imageAlt ? ' · ' : null}
                    {playbook.imageCreditUrl ? (
                      <a
                        href={playbook.imageCreditUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                      >
                        {playbook.imageCredit}
                      </a>
                    ) : (
                      playbook.imageCredit
                    )}
                  </>
                ) : null}
              </figcaption>
            ) : null}
          </figure>
        ) : null}

        {playbook.steps.length > 0 ? (
          <section className="steps" aria-labelledby="steps-title">
            <h2 id="steps-title" className="steps__heading">
              {pluralStepLabel(playbook.stepLabel)}
            </h2>
            <ol className="steps__list">
              {playbook.steps.map((step, index) => (
                <li key={`${step.title}-${index}`} className="step">
                  <span className="step__num" aria-hidden="true">
                    {faDigits(index + 1)}
                  </span>
                  <div className="step__body">
                    <h3 className="step__title">{step.title}</h3>
                    {step.detail ? <p className="step__detail">{step.detail}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {hasMarker ? (
          <>
            <Prose content={beforeGallery} />
            <ArchitectureGallery title={playbook.galleryTitle} images={playbook.gallery} />
            <Prose content={afterGallery} />
          </>
        ) : (
          <>
            <Prose content={playbook.content} />
            <ArchitectureGallery title={playbook.galleryTitle} images={playbook.gallery} />
          </>
        )}

        <ShareActions title={playbook.title} path={`/playbook/${playbook.slug}`} />

        {mentioned.length > 0 ? (
          <aside className="article-concepts" aria-label="مفاهیم این پلی‌بوک">
            <span className="article-concepts__label">مفاهیم این پلی‌بوک</span>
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
