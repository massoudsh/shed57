import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site-config'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: ['GPTBot', 'ClaudeBot', 'Claude-Web'] },
      { userAgent: '*', allow: '/' }
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`
  }
}
