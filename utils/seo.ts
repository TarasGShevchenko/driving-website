import type { Metadata } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL
const SITE_NAME = 'Автошкола Driving'

// A page that sets `openGraph` replaces the layout's whole object,
// so every route builds its own from these shared fields.
export const getPageMetadata = ({
  path,
  title,
  description,
}: {
  path: string
  title: string
  description: string
}): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    url: path,
    title,
    description,
    siteName: SITE_NAME,
    images: [{ url: '/img/hero.webp', width: 1920, height: 1280, alt: SITE_NAME }],
    locale: 'uk_UA',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description },
})

// JSON-LD for Google's local results: the school, its address, phone and the website
export const getStructuredData = () => {
  const instagramUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['DrivingSchool', 'LocalBusiness'],
        '@id': `${BASE_URL}/#school`,
        name: SITE_NAME,
        url: BASE_URL,
        logo: `${BASE_URL}/icons/logo-contact.png`,
        image: `${BASE_URL}/img/hero.webp`,
        description:
          'Автошкола на Харківському масиві: теорія, практичне водіння та індивідуальні заняття з інструктором.',
        telephone: '+380504408800',
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Харківське шосе, 144-б, ТЦ «Сільпо», 2-й поверх',
          addressLocality: 'Київ',
          addressCountry: 'UA',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 50.42137, longitude: 30.64979 },
        areaServed: { '@type': 'City', name: 'Київ' },
        sameAs: instagramUrl ? [instagramUrl] : [],
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: BASE_URL,
        name: SITE_NAME,
        inLanguage: 'uk-UA',
        publisher: { '@id': `${BASE_URL}/#school` },
      },
    ],
  }
}
