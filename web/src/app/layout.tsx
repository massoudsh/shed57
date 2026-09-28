import type { Metadata } from 'next'

import { TrippyAtmosphere } from '@/components/TrippyAtmosphere'
import { site } from '@/lib/site'

import './globals.css'

export const metadata: Metadata = {
  title: {
    default: site.title,
    template: `%s • ${site.title}`,
  },
  description: site.description,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa-IR" dir="rtl">
      <body className="trippy-body antialiased">
        <TrippyAtmosphere />
        <div className="site-shell">{children}</div>
      </body>
    </html>
  )
}
