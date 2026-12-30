import type { MetadataRoute } from 'next'
import { discoveryPages } from '@/lib/discovery'
import { collectPublications } from '@/lib/publications'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...discoveryPages.filter((page) => page.sitemap).map(({ href }) => ({
      url: href === '/' ? site.url : `${site.url}${href}`
    })),
    ...collectPublications().filter((item) => item.discovery.sitemap).map((item) => ({
      url: `${site.url}${item.href}`, lastModified: item.date,
      changeFrequency: 'monthly' as const, priority: item.kind === 'post' ? 0.7 : 0.6
    }))
  ]
}
