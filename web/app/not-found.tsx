import Link from 'next/link'
import { SiteShell } from '@/components/SiteShell'

export default function NotFound() {
  return (
    <SiteShell lang="fa">
      <main className="py-24 text-center">
        <h1 className="trippy-title text-3xl font-bold">۴۰۴</h1>
        <p className="mt-4 text-muted-foreground">این صفحه پیدا نشد.</p>
        <Link href="/" className="vf-btn vf-btn--default vf-btn--md mt-8 inline-flex">
          خانه
        </Link>
      </main>
    </SiteShell>
  )
}
