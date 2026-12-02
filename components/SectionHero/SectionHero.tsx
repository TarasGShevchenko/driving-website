'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'

import { useModal } from '@/context'
import { routes } from '@/constants'
import { Button } from '@/components/common'

export function SectionHero() {
  const { openModal } = useModal()

  // Scroll hint, hidden once the page is scrolled (same threshold as the header background)
  const [showScrollHint, setShowScrollHint] = useState(true)

  useEffect(() => {
    const handleScroll = () => setShowScrollHint(window.scrollY <= 80)

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative flex min-h-svh w-full flex-col bg-black pt-[120px] pb-20">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src={'/img/hero.webp'}
          alt="Автошкола Driving"
          fill
          priority
          className="object-cover object-[70%_center] sm:object-[80%_center] lg:object-center"
        />
        <div className="absolute inset-0 z-10 bg-black/65" />
      </div>

      <div className="relative z-20 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-8 px-4 text-center sm:gap-14">
        <div>
          <h1 className="mb-4 text-4xl font-semibold tracking-wide text-white sm:mb-6 sm:text-[46px]">
            Автошкола DRIVING
          </h1>

          <p className="text-3xl leading-tight font-semibold text-white sm:text-[40px]">
            Почніть свій шлях до безпечного та впевненого водіння!
          </p>
        </div>

        <div className="flex w-full flex-col items-center gap-1 rounded-2xl bg-[#ffca3e] px-3.5 py-3 text-center text-[#1b1b1b] shadow-[0_8px_25px_rgba(0,0,0,0.2)] sm:w-fit sm:px-6 sm:py-3.5">
          <span className="text-xs font-bold tracking-wide uppercase sm:text-[15px]">
            Саме час записатися — поки діє поточна ціна до Нового року!
          </span>
          <span className="text-[11px] tracking-wide sm:text-xs">
            Кількість місць обмежена — лише 2 групи.
          </span>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <Button href={routes.price.href} size="lg" className="hover:scale-105">
            Подивитись ціни
          </Button>

          <Button onClick={openModal} size="lg" className="hover:scale-105">
            Замовити дзвінок
          </Button>
        </div>
      </div>

      <ChevronDown
        aria-hidden
        size={32}
        className={`pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2 animate-bounce text-white/70 transition-opacity duration-500 ${
          showScrollHint ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </section>
  )
}
