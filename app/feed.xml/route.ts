import { renderFeed } from '@/lib/feed'

export const dynamic = 'force-dynamic'

export async function GET() {
  return new Response(renderFeed(), {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600'
    }
  })
}
