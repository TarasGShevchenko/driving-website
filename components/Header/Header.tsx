'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Phone, X } from 'lucide-react'

import { routes } from '@/constants'
import { useModal } from '@/context'

export function Header() {
  const pathname = usePathname()
  const isMain = pathname === routes.main.href

  const { openModal } = useModal()

  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const staticNav = !isMain || isScrolled

  const goToInstagram = () => {
    const instagramWebUrl = process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://instagram.com'

    if (window.innerWidth <= 768) {
      window.location.href = instagramWebUrl
    } else {
      window.open(instagramWebUrl, '_blank', 'noopener,noreferrer')
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-500 ${
          staticNav ? 'bg-[#1b1b1b]/90 shadow-lg backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div
          className={`mx-auto flex w-full items-center justify-between px-4 transition-all duration-500 sm:px-6 ${
            staticNav ? 'min-h-[80px] max-w-7xl' : 'min-h-[120px] max-w-[1320px]'
          }`}
        >
          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center lg:flex">
            {Object.entries(routes).map(([key, value]) => (
              <Link
                key={key}
                href={value.href}
                className={`border-b-[3px] px-[10px] py-2 text-[13px] font-medium transition-colors duration-300 ${
                  pathname === value.href
                    ? 'border-[#ffca3e] text-white'
                    : 'border-transparent text-white hover:border-[#ffca3e]'
                }`}
              >
                {value.label}
              </Link>
            ))}
          </nav>

          {/* DESKTOP INFO */}
          <div className="hidden items-center lg:flex">
            <Link href={routes.main.href} className="flex items-center">
              <Image
                src="/icons/logo512.png"
                alt="logo"
                width={staticNav ? 66 : 80}
                height={staticNav ? 66 : 80}
                className="object-contain transition-all duration-500"
              />
            </Link>

            <div className="ml-3">
              <div className="text-[13px] font-bold text-[#ffca3e]">Автошкола Driving</div>

              <a
                href="tel:+380504408800"
                className="block text-[13px] font-medium text-white transition-colors hover:text-[#ffca3e]"
              >
                +380 50 440 88 00
              </a>

              <p className="text-[13px] leading-none font-medium text-white">
                Харьківське шосе, 144-б
              </p>

              <p className="text-[13px] leading-none font-medium text-white">
                (ТЦ &apos;Сільпо&apos; 2-й поверх)
              </p>
            </div>

            <button
              type="button"
              onClick={openModal}
              className="transition-bg ml-5 rounded-full border-2 border-[#ffca3e] bg-[#ffca3e] px-5 py-2 text-[13px] font-bold text-[#1b1b1b] shadow-md hover:bg-transparent hover:text-[#ffca3e]"
            >
              Замовити дзвінок
            </button>
          </div>

          {/* MOBILE HEADER */}
          <div className="flex w-full items-center justify-between lg:hidden">
            <Link
              href={routes.main.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center"
            >
              <Image
                src="/icons/logo512.png"
                alt="logo"
                width={66}
                height={66}
                className="object-contain"
              />
            </Link>

            <div className="flex items-center">
              <a href="tel:+380504408800" aria-label="link-phone-mobile" className="p-2 text-white">
                <Phone size={22} />
              </a>

              <button
                type="button"
                onClick={goToInstagram}
                aria-label="instagram"
                className="cursor-pointer p-2 text-white transition-colors hover:text-[#ffca3e]"
              >
                <Image
                  src={'/icons/instagram.svg'}
                  alt="instagram"
                  width={24}
                  height={24}
                  className="object-contain brightness-0 invert"
                />
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label="open menu"
                className="p-2 text-white"
              >
                <Menu size={28} />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1b1b1b]/98 backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="close menu"
              className="absolute top-6 right-6 p-2 text-white"
            >
              <X size={36} />
            </button>

            <div className="flex flex-col items-center gap-8">
              {Object.entries(routes).map(([key, value], index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    href={value.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-2xl font-semibold transition-colors ${
                      pathname === value.href ? 'text-[#ffca3e]' : 'text-white hover:text-white/70'
                    }`}
                  >
                    {value.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Object.values(routes).length * 0.08 }}
                className="mt-6 flex flex-col items-center gap-4"
              >
                <a href="tel:+380504408800" className="text-lg font-bold text-[#ffca3e]">
                  +380 50 440 88 00
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setIsOpen(false)
                    openModal()
                  }}
                  className="rounded-full bg-[#ffca3e] px-6 py-3 text-base font-bold text-[#1b1b1b]"
                >
                  Замовити дзвінок
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
