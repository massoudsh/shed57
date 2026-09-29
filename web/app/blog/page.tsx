import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/Button'
import { SiteShell } from '@/components/SiteShell'
import { formatPostDate, getAllPosts } from '@/lib/blog'
import { getTranslations } from '@/lib/translations'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'هذیان',
  description: siteConfig.description
}

export default function BlogIndexPage() {
  const posts = getAllPosts()
  const t = getTranslations('fa')

  return (
    <SiteShell lang="fa">
      <main className="blog-trippy mt-6 lg:mt-10">
        <div id="content-header" className="animate mb-8">
          <h1 className="text-3xl font-bold">{t.blog.title}</h1>
          <p className="mt-2 text-muted-foreground">{siteConfig.description}</p>
        </div>
        <Button href="/" variant="ghost" size="sm">
          {t.blog.back}
        </Button>
        <ul className="mt-6 flex flex-col gap-4">
          {posts.map((post) => (
            <li key={post.slug} className="vf-card trippy-liquid p-5">
              <Link href={`/blog/${post.slug}`} className="block space-y-2">
                <h2 className="text-xl font-semibold">{post.title}</h2>
                <p className="text-muted-foreground">{post.description}</p>
                <time className="text-xs text-muted-foreground" dateTime={post.publishDate.toISOString()}>
                  {formatPostDate(post.publishDate, 'fa')}
                </time>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </SiteShell>
  )
}
