import type { NextConfig } from 'next'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = path.dirname(fileURLToPath(import.meta.url))

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  output: 'standalone',
  outputFileTracingRoot: path.join(projectRoot, '..'),
  eslint: {
    ignoreDuringBuilds: true
  },
  experimental: {
    externalDir: true
  },
  async rewrites() {
    return [
      { source: '/api/quote.json', destination: '/api/quote' },
      { source: '/api/posts.json', destination: '/api/posts' },
      { source: '/api/tags.json', destination: '/api/tags' },
      { source: '/api/site.json', destination: '/api/site' },
      { source: '/api/projects.json', destination: '/api/projects' }
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'massoud.dev'
      }
    ],
    unoptimized: process.env.NODE_ENV === 'development'
  }
}

export default nextConfig
