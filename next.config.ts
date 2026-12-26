import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: 'standalone',
  async redirects() {
    return [
      {
        source: '/playbook/chaharchoob-shurka',
        destination: '/playbook/chaharchoob-shoraka',
        permanent: true
      }
    ]
  }
}

export default nextConfig
