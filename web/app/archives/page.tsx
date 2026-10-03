import Link from 'next/link'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'
import { formatPostDate, getAllPosts } from '@/lib/blog'

export default function ArchivesPage() {
  const posts = getAllPosts()
  const byYear = new Map<number, typeof posts>()
  for (const post of posts) {
    const year = post.publishDate.getFullYear()
    byYear.set(year, [...(byYear.get(year) ?? []), post])
  }

  return (
    <SiteShell lang="fa">
      <SubpageLayout title="آرشیو" backHref="/blog">
        {[...byYear.entries()]
          .sort((a, b) => b[0] - a[0])
          .map(([year, yearPosts]) => (
            <section key={year} className="mb-8">
              <h2 className="mb-3 text-xl font-bold">{year}</h2>
              <ul className="space-y-2">
                {yearPosts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="text-brand-link">
                      {post.title}
                    </Link>
                    <span className="ms-2 text-xs text-muted-foreground">{formatPostDate(post.publishDate, 'fa')}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </SubpageLayout>
    </SiteShell>
  )
}
