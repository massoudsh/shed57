import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Keep Next isolated under web/ while Astro remains the live app at repo root.
  output: 'standalone',
  turbopack: {
    // Pin workspace root to this package (avoid picking up repo-root lockfile).
    root: process.cwd(),
  },
}

export default nextConfig
