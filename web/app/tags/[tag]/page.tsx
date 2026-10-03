import Link from 'next/link'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'
import { formatPostDate, getPostsByTag } from '@/lib/blog'

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params
  const decoded = decodeURIComponent(tag)
  const posts = getPostsByTag(decoded)

  return (
    <SiteShell lang="fa">
      <SubpageLayout title={`برچسب: ${decoded}`} backHref="/tags">
        <ul className="space-y-4">
          {posts.map((post) => (
            <li key={post.slug} className="vf-card trippy-liquid p-4">
              <Link href={`/blog/${post.slug}`}>
                <h2 className="font-semibold">{post.title}</h2>
                <p className="text-sm text-muted-foreground">{post.description}</p>
                <time className="text-xs">{formatPostDate(post.publishDate, 'fa')}</time>
              </Link>
            </li>
          ))}
        </ul>
      </SubpageLayout>
    </SiteShell>
  )
}
