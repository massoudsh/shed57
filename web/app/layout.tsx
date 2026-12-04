import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/ThemeProvider'
import { BOOT_SCRIPT } from '@/lib/preferences'
import { siteConfig } from '@/lib/site-config'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s • ${siteConfig.title}`
  },
  description: siteConfig.description,
  icons: { icon: siteConfig.favicon }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa-IR" dir="rtl" suppressHydrationWarning>
      <head>
        {/* Applies stored theme and reader settings before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider />
        {children}
      </body>
    </html>
  )
}
