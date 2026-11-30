'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

import { advantages } from '@/data'

export function SectionAdvantages() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16">
      <div className="flex flex-wrap justify-center gap-6">
        {advantages.map(({ icon, name, content }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="flex max-w-sm flex-col items-center rounded-2xl border border-zinc-100 bg-zinc-50 p-6 text-center shadow-sm"
          >
            <div className="mb-4">
              <Image src={icon} alt={name} width={50} height={50} className="object-contain" />
            </div>
            <h3 className="mb-2 text-lg font-bold">{name}</h3>
            <p className="text-sm text-zinc-600">{content}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
