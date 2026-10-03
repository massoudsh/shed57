import type { Metadata } from 'next'
import { ThemeProvider } from '@/components/ThemeProvider'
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
      <body className="min-h-screen antialiased">
        <ThemeProvider />
        {children}
      </body>
    </html>
  )
}
