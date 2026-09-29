import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteShell } from '@/components/SiteShell'

export const metadata: Metadata = {
  title: 'پروژه‌ها'
}

export default function ProjectsPlaceholderPage() {
  return (
    <SiteShell lang="fa">
      <main className="py-16 text-center">
        <h1 className="trippy-title text-2xl font-bold">پروژه‌ها — مهاجرت در جریان</h1>
        <p className="mt-4 text-muted-foreground">محتوای این بخش از Astro به Next.js منتقل می‌شود.</p>
        <Link href="/" className="vf-btn vf-btn--default vf-btn--md mt-8 inline-flex">
          خانه
        </Link>
      </main>
    </SiteShell>
  )
}
