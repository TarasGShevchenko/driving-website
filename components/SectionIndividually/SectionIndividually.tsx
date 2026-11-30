'use client'

import { motion } from 'framer-motion'
import { individuals } from '@/data'
import { CardIndividually } from '@/components'

export function SectionIndividually() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16">
      <div className="flex flex-wrap justify-center gap-6">
        {individuals.map((card, i) => (
          <CardIndividually key={i} card={card} index={i} />
        ))}
      </div>
    </section>
  )
}
