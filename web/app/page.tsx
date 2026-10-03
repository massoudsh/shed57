import type { Metadata } from 'next'
import { HomePageContent } from '@/components/HomePageContent'
import { SiteShell } from '@/components/SiteShell'
import { getAllPosts } from '@/lib/blog'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'خانه',
  description: siteConfig.description
}

export default function HomePage() {
  const latestPosts = getAllPosts().slice(0, 8)

  return (
    <SiteShell lang="fa" showBg highlightColor="#047857">
      <HomePageContent lang="fa" latestPosts={latestPosts} />
    </SiteShell>
  )
}
