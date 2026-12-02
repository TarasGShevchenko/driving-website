'use client'

import { IndividuallyType } from '@/types'
import { useModal } from '@/context'
import { Button, CardBadge, Reveal } from '@/components/common'

interface CardIndividuallyProps {
  card: IndividuallyType
  index: number
}

export function CardIndividually({ card, index }: CardIndividuallyProps) {
  const { type, price, time } = card

  const { openModal } = useModal()

  return (
    <Reveal
      delay={index * 0.1}
      className="flex h-[400px] w-[320px] flex-col items-center justify-evenly rounded-2xl border border-zinc-100 bg-white p-6 shadow-[0px_0px_10px_0px_#e5e5e5]"
    >
      <CardBadge>{type}</CardBadge>

      <div className="mx-5 my-[5px] text-[30px] font-semibold text-[#1b1b1b]">{price}</div>

      <div className="mx-5 my-[5px] text-[22px] font-normal text-[#7c7c7c]">{time}</div>

      <Button onClick={openModal}>Подати заявку</Button>
    </Reveal>
  )
}
