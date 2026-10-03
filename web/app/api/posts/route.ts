import { z } from 'zod'
import { getAllPosts, paginatePosts } from '@/lib/blog'
import { jsonResponse } from '@/lib/json-response'

const querySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(10)
})

export async function GET(request: Request) {
  const url = new URL(request.url)
  const parsed = querySchema.safeParse({
    page: url.searchParams.get('page') ?? undefined,
    pageSize: url.searchParams.get('pageSize') ?? undefined
  })
  if (!parsed.success) {
    return jsonResponse({ error: 'Invalid query parameters', issues: parsed.error.flatten() }, { status: 400 })
  }

  const allPosts = getAllPosts()
  const mapped = allPosts.map((post) => ({
    slug: post.slug,
    url: `/blog/${post.slug}`,
    title: post.title,
    description: post.description,
    publishDate: post.publishDate,
    updatedDate: post.updatedDate ?? null,
    tags: post.tags,
    language: post.language ?? null
  }))

  const { items, pagination } = paginatePosts(mapped, parsed.data.page, parsed.data.pageSize)
  return jsonResponse(
    { items, pagination },
    { headers: { 'cache-control': 'public, max-age=300' } }
  )
}
