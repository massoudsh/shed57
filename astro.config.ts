import { rehypeHeadingIds } from '@astrojs/markdown-remark'
import node from '@astrojs/node'
import AstroPureIntegration from 'astro-pure'
import { defineConfig } from 'astro/config'
import compress from '@playform/compress'
import rehypeKatex from 'rehype-katex'
import remarkMath from 'remark-math'

import rehypeAutolinkHeadings from './src/plugins/rehype-auto-link-headings.ts'
import rehypePersianReadingTime from './src/plugins/rehype-persian-reading-time.ts'
// Local integrations
import config from './src/site.config.ts'

// Helper function to define standard server headers for security and compliance
const getSecurityHeaders = () => {
  // If a privacy-first analytics script is configured (see Analytics.astro),
  // widen script-src to allow that single origin. Left empty by default so
  // CSP stays 'self'-only when analytics is not enabled.
  const analyticsScriptSrc = process.env.PUBLIC_ANALYTICS_SCRIPT_SRC || ''
  const analyticsOrigin = analyticsScriptSrc ? new URL(analyticsScriptSrc).origin : ''
  const provider = process.env.PUBLIC_ANALYTICS_PROVIDER || ''
  const DEFAULT_ANALYTICS_ORIGIN: Record<string, string> = {
    plausible: 'https://plausible.io',
    umami: 'https://analytics.umami.is'
  }
  const scriptSrcExtra = analyticsOrigin || DEFAULT_ANALYTICS_ORIGIN[provider] || ''

  return {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Content-Security-Policy':
      `default-src 'self'; script-src 'self' 'unsafe-inline'${scriptSrcExtra ? ` ${scriptSrcExtra}` : ''}; ` +
      "style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;"
  }
}

// Helper function to configure standard markdown processing plugins
const getMarkdownPlugins = () => ({
  remarkPlugins: [remarkMath],
  rehypePlugins: [
    [rehypeKatex, {}], // For KaTeX rendering
    rehypeHeadingIds, // Generates IDs for headings
    [
      rehypeAutolinkHeadings,
      {
        behavior: 'append',
        properties: { className: ['anchor'] },
        content: { type: 'text', value: '#' }
      }
    ], // Adds anchor links to headings
    rehypePersianReadingTime // Localizes astro-pure's reading time string to Persian
  ]
})

// Helper function for Astro's Vite config to optimize build settings
const getViteConfig = () => ({
  plugins: [
    // visualizer({ ... }) - Uncomment if needed for bundle analysis
  ],
  build: {
    sourcemap: process.env.NODE_ENV === 'development' // Only source maps in development
  }
})

export default defineConfig({
  // Top-Level Options
  site: 'https://massoud.dev',
  trailingSlash: 'never',

  // Adapter (self-hosted Node, standalone server)
  adapter: node({ mode: 'standalone' }),
  output: 'server', // Enable server-side rendering for dynamic features

  // Image optimization
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp'
    }
  },

  integrations: [
    AstroPureIntegration(config),
    compress({ CSS: false, Image: false, JavaScript: false, JSON: false, SVG: false })
  ],

  // --- Configuration Blocks ---
  server: {
    host: '127.0.0.1',
    port: parseInt(process.env.PORT || '4321'),
    headers: getSecurityHeaders() // Use helper for security headers
  },

  // Cast: plugin tuple shapes from remark/rehype are wider than Astro's typed Plugin list.
  markdown: getMarkdownPlugins() as Record<string, unknown>,

  experimental: {
    contentIntellisense: true
  },

  vite: getViteConfig() // Use helper function for clean vite configuration
})
