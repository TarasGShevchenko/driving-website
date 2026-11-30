import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import './globals.css'
import { ModalProvider } from '@/context'
import { Header, Footer, Modal } from '@/components'

const inter = Inter({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})
export const metadata: Metadata = {
  title: 'Автошкола Driving',
  description: 'Почніть свій шлях до безпечного та впевненого водіння!',
  keywords: [
    'автошкола Driving',
    'автошкола Сільпо',
    'автошкола харківський масив',
    'автошкола харківське шосе',
    'автошкола лівий берег',
    'автошкола дарницький район',
    'водійські права',
    'навчання водінню',
    'автомобільна школа',
    'теоретичне навчання',
    'практичне навчання',
    'курси водіння',
    'інструктори водіння',
    'екзаменаційний центр',
    'робочі години',
    'підготовка до здачі іспитів',
    'уроки водіння',
    'державні іспити',
    'медичне обстеження',
    'теоретичний тест',
    'практичний тест',
    'управління автомобілем',
    'безпека на дорозі',
    'правила дорожнього руху',
    'знаки дорожнього руху',
    'дорожні обмеження',
    'дорожні знаки',
    'здача іспитів',
    'водійські категорії',
    ' досвід водіння',
  ],
  authors: [{ name: 'Driving School' }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL!),

  alternates: { canonical: '/' },

  openGraph: {
    title: 'Автошкола Driving',
    description: 'Почніть свій шлях до безпечного та впевненого водіння!',
    images: [
      {
        url: '/img/hero.webp',
        width: 1200,
        height: 630,
        alt: 'Автошкола Driving',
      },
    ],
    locale: 'uk_UA',
    type: 'website',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Автошкола Driving',
    description: 'Почніть свій шлях до безпечного та впевненого водіння!',
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="ua" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <ModalProvider>
          <Header />
          {children}
          <Modal />
          <Footer />
        </ModalProvider>
      </body>
    </html>
  )
}
