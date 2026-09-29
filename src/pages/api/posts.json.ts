import type { APIRoute } from 'astro'
import { z } from 'astro:content'
import { getBlogCollection, sortMDByDate } from 'astro-pure/server'

const querySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(10)
})

export const GET: APIRoute = async ({ url }) => {
  const parsedQuery = querySchema.safeParse({
    page: url.searchParams.get('page') ?? undefined,
    pageSize: url.searchParams.get('pageSize') ?? undefined
  })

  if (!parsedQuery.success) {
    return new Response(
      JSON.stringify({ error: 'Invalid query parameters', issues: parsedQuery.error.flatten() }),
      {
        status: 400,
        headers: { 'content-type': 'application/json; charset=utf-8' }
      }
    )
  }

  const { page, pageSize } = parsedQuery.data

  // getBlogCollection() already excludes draft posts in production
  const allPosts = sortMDByDate(await getBlogCollection())
  const total = allPosts.length
  const start = (page - 1) * pageSize

  const items = allPosts.slice(start, start + pageSize).map((post) => ({
    slug: post.id,
    url: `/blog/${post.id}`,
    title: post.data.title,
    description: post.data.description,
    publishDate: post.data.publishDate,
    updatedDate: post.data.updatedDate ?? null,
    tags: post.data.tags,
    language: post.data.language ?? null
  }))

  return new Response(
    JSON.stringify({
      items,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.max(1, Math.ceil(total / pageSize))
      }
    }),
    {
      headers: {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'public, max-age=300'
      }
    }
  )
}
