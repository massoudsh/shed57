import { siteConfig } from '@/lib/site-config'
import { jsonResponse } from '@/lib/json-response'

export async function GET() {
  return jsonResponse(
    {
      title: siteConfig.title,
      description: siteConfig.description,
      author: siteConfig.author,
      language: 'fa-IR',
      url: siteConfig.url,
      social: siteConfig.footer.social
    },
    { headers: { 'cache-control': 'public, max-age=3600' } }
  )
}
