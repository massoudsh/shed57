import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'standalone',
  async headers() {
    return [{ source: '/fekrgah', headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }] }]
  },
  async redirects() {
    return [
      {
        source: '/playbook/chaharchoob-shurka',
        destination: '/playbook/chaharchoob-shoraka',
        permanent: true
      },
      {
        source: '/blog/soleh-57',
        destination: '/observers/soleh-57',
        permanent: true
      }
    ]
  }
}

export default nextConfig
