'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {routes} from "@/constants";

export function SectionAbout() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center gap-10 lg:flex-row"
      >
        <div className="h-auto w-full max-w-md overflow-hidden rounded-2xl shadow-lg">
          <Image
            src={'/img/about.webp'}
            alt="about"
            width={480}
            height={270}
            className="h-auto w-full object-cover"
          />
        </div>
        <div className="flex max-w-xl flex-col items-start">
          <h3 className="mb-4 text-2xl font-bold">АВТОШКОЛА DRIVING</h3>
          <p className="mb-6 leading-relaxed text-zinc-600">
            Ласкаво просимо до автошколи &apos;DRIVING&apos;! Ми пропонуємо високоякісні послуги
            навчання, що допоможуть вам стати впевненим водієм на дорозі. Надаємо послуги навчання
            водіння для учнів будь-якого рівня складності, від початківців до впевнених водіїв.
          </p>
          <Link href={routes.about.href} className="font-bold text-[#ffca3e] hover:underline">
            Детальніше &rarr;
          </Link>
        </div>
      </motion.div>
    </section>
  )
}
