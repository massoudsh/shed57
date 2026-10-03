import Link from 'next/link'
import { SiteShell } from '@/components/SiteShell'
import { SubpageLayout } from '@/components/SubpageLayout'
import { runbookEntries } from '@/data/runbook-entries'

export default function RunbookPage() {
  return (
    <SiteShell lang="fa">
      <SubpageLayout title="ران‌بوک">
        <div className="grid gap-4 md:grid-cols-2">
          {runbookEntries.map((entry) => (
            <Link key={entry.href} href={entry.href} className="vf-card trippy-liquid block p-5">
              <span className="text-2xl">{entry.emoji}</span>
              <h2 className="mt-2 text-lg font-bold">{entry.title}</h2>
              <p className="text-sm text-muted-foreground">{entry.description}</p>
            </Link>
          ))}
        </div>
      </SubpageLayout>
    </SiteShell>
  )
}
