import type { MetadataRoute } from 'next'
import { getAllPosts, getPostSlugs } from '@/lib/blog'
import { siteConfig } from '@/lib/site-config'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getPostSlugs().map((slug) => ({
    url: `${siteConfig.url}/blog/${slug}`,
    lastModified: getAllPosts().find((p) => p.slug === slug)?.publishDate
  }))

  const staticRoutes = [
    '',
    '/en',
    '/blog',
    '/writers',
    '/about',
    '/projects',
    '/voice',
    '/search',
    '/tags',
    '/archives',
    '/framework',
    '/partners-handbook',
    '/runbook',
    '/drawings',
    '/portrait',
    '/trips',
    '/fashion',
    '/donate',
    '/terms'
  ].map((path) => ({ url: `${siteConfig.url}${path}` }))

  return [...staticRoutes, ...posts]
}
