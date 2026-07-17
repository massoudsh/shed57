import { rehypeHeadingIds } from '@astrojs/markdown-remark'
import vercel from '@astrojs/vercel'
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
const getSecurityHeaders = () => ({
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:;"
})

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
  },
  ssr: {
    noExternal: ['@astrojs/vercel']
  }
})

export default defineConfig({
  // Top-Level Options
  site: 'https://massoud.dev',
  trailingSlash: 'never',

  // Adapter (Vercel recommended)
  adapter: vercel(),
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

  markdown: getMarkdownPlugins(), // Use helper function for structured plugin loading

  experimental: {
    contentIntellisense: true
  },

  vite: getViteConfig() // Use helper function for clean vite configuration
})
