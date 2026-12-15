import type { Metadata } from 'next'
import Link from 'next/link'

import { routes } from '@/constants'
import { PageContainer, SectionTitle } from '@/components'

// Shown after a form is sent; no reason for it to show up in search
export const metadata: Metadata = {
  title: 'Дякуємо за запит',
  robots: { index: false, follow: true },
}

export default function ThankYouPage() {
  return (
    <PageContainer>
      <SectionTitle>Дякуємо за ваш запит!</SectionTitle>

      <Link
        href={routes.main.href}
        className="cursor-pointer rounded-[10px] bg-[#ffca3e] px-6 py-3 text-[15px] leading-none font-medium text-[#1b1b1b] transition-all hover:bg-[#ffca3e] hover:text-black hover:shadow-[0px_0px_10px_0px_#ffca3e]"
      >
        На головну
      </Link>
    </PageContainer>
  )
}
