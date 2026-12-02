'use client'

import Image from 'next/image'

import { advantages } from '@/data'
import { Reveal } from '@/components/common'

export function SectionAdvantages() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16">
      <div className="flex flex-wrap justify-center gap-6">
        {advantages.map(({ icon, name, content }, i) => (
          <Reveal
            key={i}
            delay={i * 0.1}
            className="flex max-w-sm flex-col items-center rounded-2xl border border-zinc-100 bg-zinc-50 p-6 text-center shadow-sm"
          >
            <div className="mb-4">
              <Image src={icon} alt={name} width={50} height={50} className="object-contain" />
            </div>
            <h3 className="mb-2 text-[24px] font-medium text-[#1b1b1b]">{name}</h3>
            <p className="text-sm text-zinc-600">{content}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
