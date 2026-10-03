import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteShell } from '@/components/SiteShell'
import { authorDisplayName, getAllAuthors, getAuthorBySlug } from '@/lib/authors'
import { getPostsByAuthor } from '@/lib/blog'

interface WriterPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return getAllAuthors().map((author) => ({ slug: author.slug }))
}

export async function generateMetadata({ params }: WriterPageProps): Promise<Metadata> {
  const { slug } = await params
  const writer = getAuthorBySlug(slug)
  if (!writer) return { title: 'نویسنده‌ها' }
  return {
    title: authorDisplayName(writer, 'fa'),
    description: writer.bioFa || writer.bio
  }
}

export default async function WriterPage({ params }: WriterPageProps) {
  const { slug } = await params
  const writer = getAuthorBySlug(slug)
  if (!writer) notFound()

  const display = authorDisplayName(writer, 'fa')
  const bio = writer.bioFa || writer.bio
  const roleLabel = writer.role === 'founder' ? 'بنیان‌گذار' : 'نویسنده'
  const posts = getPostsByAuthor(writer.slug)

  return (
    <SiteShell lang="fa">
      <section className="page-media-hero trippy-liquid">
        <div>
          <p className="home-eyebrow">{roleLabel}</p>
          <h2>{display}</h2>
          {writer.pronouns ? (
            <p className="m-0 text-sm text-muted-foreground" dir="ltr">
              {writer.pronouns}
            </p>
          ) : null}
          {bio ? <p>{bio}</p> : null}
          {writer.links.length > 0 ? (
            <ul className="mt-3 flex list-none flex-wrap gap-3 p-0">
              {writer.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </section>

      <section className="mt-8">
        <h3 className="mb-4 text-lg font-semibold">نوشته‌ها</h3>
        {posts.length === 0 ? (
          <p className="card-surface trippy-liquid p-4">
            هنوز نوشته‌ای از این نویسنده منتشر نشده است.
          </p>
        ) : (
          <ul className="grid list-none gap-4 p-0">
            {posts.map((post) => (
              <li key={post.slug} className="card-surface trippy-liquid p-4">
                <Link href={`/blog/${post.slug}`} className="grid gap-1 no-underline text-inherit">
                  <h4 className="m-0 text-base font-bold">{post.title}</h4>
                  <p className="m-0 leading-7 text-muted-foreground">{post.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </SiteShell>
  )
}
