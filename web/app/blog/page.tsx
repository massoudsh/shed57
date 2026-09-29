import type { Metadata } from 'next'
import { BlogListView } from '@/components/BlogListView'
import { SiteShell } from '@/components/SiteShell'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'هذیان',
  description: siteConfig.description
}

export default function BlogIndexPage() {
  return (
    <SiteShell lang="fa">
      <BlogListView page={1} />
    </SiteShell>
  )
}
