'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

import { PriceType } from '@/types'
import { useModal } from '@/context'

interface CardPriceProps {
  card: PriceType
  index: number
}

export function CardPrice({ card, index }: CardPriceProps) {
  const { name, price, description } = card

  const { openModal } = useModal()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex min-h-[600px] w-[320px] flex-col items-center justify-between gap-6 rounded-2xl border border-zinc-100 bg-white px-6 py-20 shadow-[0px_0px_10px_0px_#e5e5e5] sm:min-h-[680px] sm:w-[400px]"
    >
      <div className="flex w-full flex-col items-center gap-6">
        <div className="relative mx-5 my-2 inline-flex h-[50px] w-[180px] skew-x-[-20deg] items-center justify-center rounded-[10px] bg-[#ffca3e] shadow-sm">
          <span className="text-[20px] font-extrabold text-[#1b1b1b] uppercase">{name}</span>
        </div>

        <div className="mx-5 my-2 text-[36px] font-semibold text-[#800000] italic sm:text-[40px]">
          {price}
        </div>

        <ul className="flex w-full flex-col space-y-4 text-left">
          {description.map(({ id, text, subtext, freeOfCharge }) => (
            <li key={id} className="flex items-start text-sm text-zinc-800 sm:text-base">
              <div className="mt-1 mr-3 shrink-0">
                <Image
                  src={'/icons/card-elem.svg'}
                  alt={'card-elem'}
                  width={20}
                  height={20}
                  className="object-contain"
                />
              </div>
              <div>
                <span className={text && subtext ? 'font-bold' : ''}>{text}</span>
                {subtext && (
                  <>
                    {' - '}
                    <span
                      className={
                        freeOfCharge ? 'font-bold text-red-600' : 'font-semibold text-zinc-900'
                      }
                    >
                      {subtext}
                    </span>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <button
        onClick={openModal}
        className="transition-bg ml-5 skew-x-[-20deg] cursor-pointer rounded-[10px] border-2 border-[#ffca3e] bg-transparent px-5 py-2 text-[13px] font-bold text-[#ffca3e] shadow-md hover:bg-[#ffca3e] hover:text-[#1b1b1b]"
      >
        Залишити заявку
      </button>
    </motion.div>
  )
}
