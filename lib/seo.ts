import type { Metadata } from 'next'
import { site } from '@/lib/site'

const rssAlternates = {
  types: {
    'application/rss+xml': `${site.url}/feed.xml`
  }
}

function absoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl
  return new URL(pathOrUrl, site.url).toString()
}

interface PageMetadataOptions {
  title: string
  description: string
  /** Site-relative path, e.g. `/blog` or `/concepts/faqdan`. */
  path: string
  type?: 'website' | 'article'
  images?: Array<{ url: string; alt?: string }>
  publishedTime?: string
  /** Skip the root title template (used for the home page). */
  absoluteTitle?: boolean
}

/**
 * Builds page metadata with a canonical URL, Open Graph and Twitter fields.
 * Every page should go through this so canonical and social tags stay in sync.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
  images,
  publishedTime,
  absoluteTitle = false
}: PageMetadataOptions): Metadata {
  const url = absoluteUrl(path)
  const resolvedImages = images?.map((image) => ({
    ...image,
    url: absoluteUrl(image.url)
  }))

  const openGraphBase = {
    title,
    description,
    locale: 'fa_IR',
    siteName: site.title,
    url,
    ...(resolvedImages ? { images: resolvedImages } : {})
  }

  const openGraph =
    type === 'article'
      ? {
          ...openGraphBase,
          type: 'article' as const,
          ...(publishedTime ? { publishedTime } : {})
        }
      : { ...openGraphBase, type: 'website' as const }

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      ...rssAlternates
    },
    openGraph,
    twitter: {
      card: 'summary',
      title,
      description,
      ...(resolvedImages ? { images: resolvedImages.map((image) => image.url) } : {})
    }
  }
}
