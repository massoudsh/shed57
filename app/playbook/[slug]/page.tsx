import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Prose } from '@/components/Prose'
import { ShareActions } from '@/components/ShareActions'
import { getConceptsInText } from '@/lib/concepts'
import { getPlaybook, getPlaybookSlugs } from '@/lib/playbooks'
import { categoryLabels, statusLabels } from '@/lib/playbook-types'
import { formatDate } from '@/lib/posts'

interface PlaybookPageProps {
  params: Promise<{ slug: string }>
}

const faDigits = (value: number) =>
  String(value).replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)])

export function generateStaticParams() {
  return getPlaybookSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PlaybookPageProps): Promise<Metadata> {
  const { slug } = await params
  const playbook = getPlaybook(slug)
  if (!playbook) return {}
  return {
    title: playbook.title,
    description: playbook.summary
  }
}

export default async function PlaybookDetailPage({ params }: PlaybookPageProps) {
  const { slug } = await params
  const playbook = getPlaybook(slug)
  if (!playbook) notFound()

  const mentioned = getConceptsInText(`${playbook.title}\n${playbook.content}`)

  return (
    <article className="article glass">
      <Link className="article__back" href="/playbook">
        → پلی‌بوک زندگی
      </Link>

      <div className="playbook-badges">
        <span className="concept-card__badge" data-tone="violet">
          {categoryLabels[playbook.category]}
        </span>
        <span className="playbook-status" data-status={playbook.status}>
          {statusLabels[playbook.status]}
        </span>
        {playbook.duration ? (
          <span className="playbook-status">{playbook.duration}</span>
        ) : null}
      </div>

      <h1 className="article__title">{playbook.title}</h1>

      {playbook.summary ? <p className="concept-lede">{playbook.summary}</p> : null}

      <div className="article__meta">
        <time dateTime={playbook.date.toISOString()}>{formatDate(playbook.date)}</time>
        {playbook.stepCount > 0 ? (
          <>
            <span aria-hidden>·</span>
            <span>{faDigits(playbook.stepCount)} قدم</span>
          </>
        ) : null}
        {playbook.tags.length > 0 ? (
          <>
            <span aria-hidden>·</span>
            <span>{playbook.tags.map((tag) => `#${tag}`).join('  ')}</span>
          </>
        ) : null}
      </div>

      {playbook.steps.length > 0 ? (
        <ol className="steps" aria-label="قدم‌ها">
          {playbook.steps.map((step, index) => (
            <li key={`${step.title}-${index}`} className="step">
              <span className="step__num" aria-hidden>
                {faDigits(index + 1)}
              </span>
              <div>
                <h2 className="step__title">{step.title}</h2>
                {step.detail ? <p className="step__detail">{step.detail}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      ) : null}

      <Prose content={playbook.content} />

      <ShareActions title={playbook.title} path={`/playbook/${playbook.slug}`} />

      {mentioned.length > 0 ? (
        <aside className="article-concepts" aria-label="مفاهیم این پلی‌بوک">
          <span className="article-concepts__label">مفاهیم این پلی‌بوک:</span>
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
