import type { Metadata } from 'next'

import {
  SectionHero,
  SectionAdvantages,
  SectionPrice,
  SectionAbout,
  SectionTitle,
} from '@/components'
import { getPageMetadata } from '@/utils'

export const metadata: Metadata = getPageMetadata({
  path: '/',
  // The layout's title template doesn't reach a page in the same segment, so the brand is spelled out
  title: 'Автошкола Driving — курси водіння в Києві',
  description:
    'Автошкола Driving на Харківському масиві: теорія та практика водіння, досвідчені інструктори, автомобілі з механічною та автоматичною коробкою. Почніть свій шлях до безпечного та впевненого водіння!',
})

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <SectionHero />

      <SectionTitle>Чим ми кращі за інших</SectionTitle>
      <SectionAdvantages />

      <SectionTitle>Наші тарифи</SectionTitle>
      <SectionPrice />

      <SectionTitle>Про компанію</SectionTitle>
      <SectionAbout></SectionAbout>
    </div>
  )
}
