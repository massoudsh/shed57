import type { Metadata } from 'next'
import { HomePageContent } from '@/components/HomePageContent'
import { SiteShell } from '@/components/SiteShell'
import { getAllPosts } from '@/lib/blog'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Home',
  description: siteConfig.description
}

export default function EnglishHomePage() {
  const latestPosts = getAllPosts().slice(0, 8)

  return (
    <SiteShell lang="en" showBg highlightColor="#047857">
      <HomePageContent lang="en" latestPosts={latestPosts} />
    </SiteShell>
  )
}
