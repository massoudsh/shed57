import type { APIRoute } from 'astro'
import { getBlogCollection, getUniqueTagsWithCount } from 'astro-pure/server'

export const GET: APIRoute = async () => {
  // getBlogCollection() already excludes draft posts in production
  const posts = await getBlogCollection()
  const tags = getUniqueTagsWithCount(posts).map(([tag, count]) => ({ tag, count }))

  return new Response(JSON.stringify({ tags }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=300'
    }
  })
}
