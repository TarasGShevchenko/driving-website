'use client'

import Image from 'next/image'

import { goToInstagram } from '@/utils'

export function InstagramButton() {
  return (
    <button
      onClick={goToInstagram}
      className="group flex cursor-pointer flex-col items-center justify-center border-none bg-transparent text-[#1b1b1b] transition-colors hover:text-[#ffca3e]"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center">
        <Image
          src={'/icons/instagram.svg'}
          alt="instagram"
          width={40}
          height={40}
          className="inline object-contain [filter:brightness(0)_saturate(100%)_invert(82%)_sepia(45%)_saturate(923%)_hue-rotate(341deg)_brightness(103%)_contrast(102%)]"
        />
      </div>
      <span className="text-center text-xl font-medium">Instagram</span>
    </button>
  )
}
