import type { MetadataRoute } from 'next'
import { getAllConcepts } from '@/lib/concepts'
import { getAllPosts } from '@/lib/posts'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.date,
    changeFrequency: 'monthly' as const,
    priority: 0.7
  }))

  const concepts = getAllConcepts().map((concept) => ({
    url: `${site.url}/concepts/${concept.slug}`,
    lastModified: concept.date,
    changeFrequency: 'monthly' as const,
    priority: 0.6
  }))

  return [
    { url: site.url, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${site.url}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    {
      url: `${site.url}/concepts`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8
    },
    { url: `${site.url}/about`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.5 },
    ...posts,
    ...concepts
  ]
}
