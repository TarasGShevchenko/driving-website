'use client'

import Image from 'next/image'

import { useModal } from '@/context'
import { routes } from '@/constants'
import { Button } from '@/components/common'

export function SectionHero() {
  const { openModal } = useModal()
  return (
    <section className="relative flex h-[700px] w-full items-center justify-center bg-black">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={'/img/hero.webp'}
          alt="Автошкола Driving"
          fill
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 z-10 bg-black/65" />
      </div>

      <div className="relative z-20 mx-auto mt-10 flex max-w-5xl flex-col items-center px-4 text-center">
        <h1 className="mb-4 text-4xl font-semibold tracking-wide text-white sm:text-[46px]">
          Автошкола DRIVING
        </h1>

        <p className="mb-8 text-3xl leading-tight font-semibold text-white sm:text-[40px]">
          Почніть свій шлях до безпечного та впевненого водіння!
        </p>

        <div className="mb-8 inline-flex items-center justify-center rounded-full bg-[#ffca3e] px-5 py-2.5 text-center text-sm font-bold tracking-wider text-[#1b1b1b] uppercase shadow-lg sm:text-base">
          🎁 Спеціальна пропозиція: Безкоштовне навчання теорії для підлітків 16–17 років
        </div>

        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
          <Button href={routes.price.href} size="md" className="hover:scale-105">
            Подивитись ціни
          </Button>

          <Button onClick={openModal} size="md" className="hover:scale-105">
            Замовити дзвінок
          </Button>
        </div>
      </div>
    </section>
  )
}
