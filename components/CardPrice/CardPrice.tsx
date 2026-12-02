'use client'

import Image from 'next/image'

import { PriceType } from '@/types'
import { useModal } from '@/context'
import { Button, CardBadge, Reveal } from '@/components/common'

interface CardPriceProps {
  card: PriceType
  index: number
}

export function CardPrice({ card, index }: CardPriceProps) {
  const { name, price, description } = card

  const { openModal } = useModal()

  return (
    <Reveal
      delay={index * 0.1}
      className="flex min-h-[600px] w-[320px] flex-col items-center justify-between gap-6 rounded-2xl border border-zinc-100 bg-white px-6 py-20 shadow-[0px_0px_10px_0px_#e5e5e5] sm:min-h-[680px] sm:w-[400px]"
    >
      <div className="flex w-full flex-col items-center gap-6">
        <CardBadge>{name}</CardBadge>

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
      <Button onClick={openModal}>Залишити заявку</Button>
    </Reveal>
  )
}
