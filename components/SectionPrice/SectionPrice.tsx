'use client'

import { motion } from 'framer-motion'
import { cards } from '@/data'
import { CardPrice } from '@/components'

export function SectionPrice() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16">
      <div className="flex flex-wrap justify-center gap-6">
        {cards.map((card, i) => (
          <CardPrice key={i} card={card} index={i} />
        ))}
      </div>
    </section>
  )
}
