import type { APIRoute } from 'astro'
import { z } from 'astro:content'

const querySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(10)
})

interface GhRepo {
  id: number
  name: string
  description: string | null
  fork: boolean
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  html_url: string
  homepage: string | null
}

const GITHUB_USERNAME = 'massoudsh'

// Keep in sync with the local project list rendered on /projects.
const localProjects = [
  {
    id: 'local-1',
    name: 'سبزینا',
    summary:
      'پلتفرم تحویل غذای سالم ویژه ورزشکاران و خانواده‌ها؛ تلاشی برای ترجمه داده، تغذیه و تجربه کاربری به یک عادت روزانه.',
    type: 'local' as const,
    links: [{ label: 'یادداشت‌ها در هذیان', href: '/blog' }]
  },
  {
    id: 'local-2',
    name: 'آزمایش‌های هلس‌پک',
    summary:
      'پروتوتایپ‌های سبک برای ردیابی عادت، دسته‌بندی خرید، آشپزخانه هوشمند و تعامل انسان و ماشین.',
    type: 'local' as const,
    links: [{ label: 'روایت‌ها در هذیان', href: '/blog' }]
  }
]

async function getGithubProjects() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      { headers: { Accept: 'application/vnd.github.v3+json' } }
    )
    if (!response.ok) return []

    const repos = (await response.json()) as GhRepo[]
    return repos
      .filter((repo) => !repo.fork)
      .map((repo) => ({
        id: `github-${repo.id}`,
        name: repo.name,
        summary: repo.description || 'توضیحاتی ثبت نشده است.',
        type: 'github' as const,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updated: repo.updated_at,
        links: [
          { label: 'GitHub', href: repo.html_url },
          ...(repo.homepage ? [{ label: 'Website', href: repo.homepage }] : [])
        ]
      }))
  } catch {
    return []
  }
}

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
  const githubProjects = await getGithubProjects()
  const allProjects = [...localProjects, ...githubProjects]

  const total = allProjects.length
  const start = (page - 1) * pageSize
  const items = allProjects.slice(start, start + pageSize)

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
        // Short cache since project data mixes a live GitHub API fetch
        'cache-control': 'public, max-age=120'
      }
    }
  )
}
