import { z } from 'zod'

const GITHUB_USERNAME = 'massoudsh'

export const localProjects = [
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

export async function getGithubProjects() {
  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      { next: { revalidate: 120 }, headers: { Accept: 'application/vnd.github.v3+json' } }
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

export const projectsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(10)
})

export async function getAllProjects() {
  const githubProjects = await getGithubProjects()
  return [...localProjects, ...githubProjects]
}
