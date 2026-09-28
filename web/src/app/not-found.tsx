import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'صفحه پیدا نشد',
}

export default function NotFound() {
  return (
    <main className="py-20 text-center" dir="rtl">
      <h1 className="mb-3 text-3xl font-bold">۴۰۴</h1>
      <p className="mb-6 text-[hsl(var(--muted-foreground))]">این صفحه پیدا نشد.</p>
      <Link href="/" className="btn-primary">
        بازگشت به سوله ۵۷
      </Link>
    </main>
  )
}
