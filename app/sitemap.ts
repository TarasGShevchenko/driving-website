import type { MetadataRoute } from 'next'

import { routes } from '@/constants'

const PRIORITIES: Record<keyof typeof routes, number> = {
  main: 1,
  price: 0.9,
  individually: 0.8,
  about: 0.7,
  contact: 0.8,
}

// /thank-you-page is left out on purpose: it is noindex
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL

  return (Object.keys(routes) as (keyof typeof routes)[]).map((key) => ({
    url: `${baseUrl}${routes[key].href === '/' ? '' : routes[key].href}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: PRIORITIES[key],
  }))
}
