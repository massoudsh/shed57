import { z } from 'zod'
import { searchPosts } from '@/lib/blog'
import { jsonResponse } from '@/lib/json-response'

const querySchema = z.object({
  q: z.string().min(1).max(120)
})

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get('q') ?? ''
  const parsed = querySchema.safeParse({ q })
  if (!parsed.success) {
    return jsonResponse({ items: [] })
  }

  const items = searchPosts(parsed.data.q).map((post) => ({
    slug: post.slug,
    title: post.title,
    description: post.description,
    url: `/blog/${post.slug}`
  }))

  return jsonResponse({ items }, { headers: { 'cache-control': 'no-store' } })
}
