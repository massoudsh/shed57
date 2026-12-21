import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Footer } from '@/components/Footer'
import { Nav } from '@/components/Nav'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s — ${site.title}`
  },
  description: site.description,
  applicationName: site.title,
  authors: [{ name: site.author, url: site.url }],
  creator: site.author,
  openGraph: {
    title: site.title,
    description: site.description,
    type: 'website',
    locale: 'fa_IR',
    siteName: site.title,
    url: site.url
  },
  twitter: {
    card: 'summary',
    title: site.title,
    description: site.description
  },
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/feed.xml'
    }
  }
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#09060f' },
    { media: '(prefers-color-scheme: light)', color: '#f5f1fb' }
  ],
  width: 'device-width',
  initialScale: 1
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        {/* Runs before paint so a saved theme never flashes the wrong palette. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('shed57-theme');if(t==='light'||t==='dark'){document.documentElement.setAttribute('data-theme',t)}}catch(e){}})()"
          }}
        />
      </head>
      <body>
        <div className="ambient" aria-hidden="true">
          <span className="ambient__photo" />
          <span className="ambient__blob ambient__blob--a" />
          <span className="ambient__blob ambient__blob--b" />
          <span className="ambient__blob ambient__blob--c" />
          <span className="ambient__grain" />
        </div>
        <a href="#main" className="skip-link">
          رفتن به محتوای اصلی
        </a>
        <Nav />
        <main id="main" className="shell">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
