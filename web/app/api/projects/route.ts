import { jsonResponse } from '@/lib/json-response'
import { getAllProjects, projectsQuerySchema } from '@/lib/projects'
import { paginatePosts } from '@/lib/blog'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const parsed = projectsQuerySchema.safeParse({
    page: url.searchParams.get('page') ?? undefined,
    pageSize: url.searchParams.get('pageSize') ?? undefined
  })
  if (!parsed.success) {
    return jsonResponse({ error: 'Invalid query parameters', issues: parsed.error.flatten() }, { status: 400 })
  }

  const allProjects = await getAllProjects()
  const { items, pagination } = paginatePosts(allProjects, parsed.data.page, parsed.data.pageSize)
  return jsonResponse(
    { items, pagination },
    { headers: { 'cache-control': 'public, max-age=120' } }
  )
}
