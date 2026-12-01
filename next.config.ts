import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  devIndicators: false,

  // Only the real domain may be indexed. Everything else (*.vercel.app, staging.driving-kiev.com.ua,
  // feature-branch previews) gets noindex. Indexing turns on by itself once the domain points to Vercel.
  async headers() {
    return [
      {
        source: '/:path*',
        missing: [{ type: 'host', value: '(www\\.)?driving-kiev\\.com\\.ua' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
}

export default nextConfig
