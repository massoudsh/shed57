import Link from 'next/link'
import { redirect } from 'next/navigation'
import { SiteShell } from '@/components/SiteShell'
import { prisma } from '@/lib/database'
import { requireAdminSession } from '@/lib/session'

export default async function AdminPage() {
  const user = await requireAdminSession()
  if (!user) redirect('/auth/login?redirect=/admin')

  const stats = {
    totalPosts: await prisma.post.count(),
    publishedPosts: await prisma.post.count({ where: { status: 'PUBLISHED' } }),
    totalUsers: await prisma.user.count(),
    totalComments: await prisma.comment.count(),
    pendingComments: await prisma.comment.count({ where: { isApproved: false } })
  }

  const recentPosts = await prisma.post.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: { author: true, _count: { select: { comments: true, likes: true } } }
  })

  return (
    <SiteShell lang="fa">
      <div className="min-h-screen py-8">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-card/70 p-4">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-muted-foreground">Welcome, {user.name || user.username}</span>
            <Link href="/auth/logout" className="text-red-600 hover:text-red-800">
              Logout
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {Object.entries(stats).map(([key, value]) => (
            <div key={key} className="vf-card trippy-liquid p-4">
              <p className="text-xs uppercase text-muted-foreground">{key}</p>
              <p className="text-2xl font-bold">{value}</p>
            </div>
          ))}
        </div>

        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold">Recent DB posts</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Public blog content is served from Markdown in <code dir="ltr">src/content/blog/</code>. These rows are the Prisma CMS layer.
          </p>
          <ul className="space-y-3">
            {recentPosts.map((post: (typeof recentPosts)[number]) => (
              <li key={post.id} className="rounded-lg border border-border p-3 text-sm">
                <strong>{post.title}</strong> — {post.status} — {post.author.email}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </SiteShell>
  )
}
