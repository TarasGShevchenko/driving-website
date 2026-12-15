import type { Metadata } from 'next'
import { Inter } from 'next/font/google'

import './globals.css'
import { ModalProvider } from '@/context'
import { Header, Footer, Modal, GoogleTags } from '@/components'
import { getStructuredData } from '@/utils'

const inter = Inter({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})
export const metadata: Metadata = {
  // Pages set only their own part: 'Контакти' → 'Контакти | Автошкола Driving'
  title: { default: 'Автошкола Driving', template: '%s | Автошкола Driving' },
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
    <html lang="uk" data-scroll-behavior="smooth">
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getStructuredData()) }}
        />
        <ModalProvider>
          <Header />
          {children}
          <Modal />
          <Footer />
        </ModalProvider>
        <GoogleTags />
      </body>
    </html>
  )
}
