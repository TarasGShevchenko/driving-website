import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  devIndicators: false,

  // Keep preview deployments (staging.driving-kiev.com.ua, feature branches) out of search engines.
  // Vercel sets VERCEL_ENV: 'production' for master, 'preview' for other branches; unset locally.
  async headers() {
    if (process.env.VERCEL_ENV !== 'preview') return []

    return [
      {
        source: '/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ]
  },
}

export default nextConfig
