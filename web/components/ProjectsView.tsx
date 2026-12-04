'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { SubpageLayout } from '@/components/SubpageLayout'

type Project = {
  id: string
  name: string
  summary: string
  type: 'local' | 'github'
  language?: string | null
  stars?: number
  forks?: number
  links: { label: string; href: string }[]
}

export function ProjectsView({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<'all' | 'local' | 'github'>('all')
  const filtered = useMemo(() => {
    if (filter === 'all') return projects
    return projects.filter((p) => p.type === filter)
  }, [filter, projects])

  return (
    <SubpageLayout title="پروژه‌ها">
      <p className="mb-6 text-muted-foreground leading-relaxed">
        نماهایی کوتاه از پروژه‌های جاری و مخازن GitHub — روایت کامل‌تر در هذیان گسترش می‌یابد.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {(['all', 'local', 'github'] as const).map((key) => (
          <button key={key} type="button" className="vf-btn vf-btn--sm vf-btn--outline" onClick={() => setFilter(key)}>
            {key === 'all' ? 'همه' : key === 'local' ? 'محلی' : 'GitHub'}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((project) => (
          <article key={project.id} className="vf-card trippy-liquid p-5" data-type={project.type}>
            <h2 className="text-lg font-bold">{project.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{project.summary}</p>
            {project.type === 'github' ? (
              <p className="mt-2 text-xs text-muted-foreground">
                {project.language ?? '—'} · ★ {project.stars ?? 0}
              </p>
            ) : null}
            <div className="mt-4 flex flex-wrap gap-2">
              {project.links.map((link) => (
                <Link key={link.href} href={link.href} className="vf-btn vf-btn--ghost vf-btn--sm">
                  {link.label}
                </Link>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SubpageLayout>
  )
}
