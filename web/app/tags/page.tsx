import Link from 'next/link'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'
import { getUniqueTags } from '@/lib/blog'

export default function TagsIndexPage() {
  const tags = getUniqueTags()
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="برچسب‌ها" backHref="/blog">
        <ul className="flex flex-wrap gap-2">
          {tags.map(({ tag, count }) => (
            <li key={tag}>
              <Link href={`/tags/${encodeURIComponent(tag)}`} className="vf-btn vf-btn--outline vf-btn--sm">
                {tag} ({count})
              </Link>
            </li>
          ))}
        </ul>
      </SubpageLayout>
    </SiteShell>
  )
}
