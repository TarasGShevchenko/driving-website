'use client'

import { SectionHero, SectionAdvantages, SectionPrice, SectionAbout, SectionTitle } from '@/components'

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
