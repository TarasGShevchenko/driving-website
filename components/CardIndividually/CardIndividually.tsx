'use client'

import { motion } from 'framer-motion'

import { IndividuallyType } from '@/types'
import { useModal } from '@/context'

interface CardIndividuallyProps {
  card: IndividuallyType
  index: number
}

export function CardIndividually({ card, index }: CardIndividuallyProps) {
  const { type, price, time } = card

  const { openModal } = useModal()

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex h-[400px] w-[320px] flex-col items-center justify-evenly rounded-2xl border border-zinc-100 bg-white p-6 shadow-[0px_0px_10px_0px_#e5e5e5]"
    >
      <div className="flex flex-col items-center justify-center">
        <div className="relative mx-5 my-[5px] inline-flex h-[50px] w-[150px] skew-x-[-20deg] items-center justify-center rounded-[10px] border-[3px] border-[#ffca3e] bg-[#ffca3e] shadow-sm">
          <span className="skew-x-[20deg] text-[24px] font-bold text-[#1b1b1b] uppercase">
            {type}
          </span>
        </div>
      </div>

      <div className="mx-5 my-[5px] text-[30px] font-semibold text-[#1b1b1b]">{price}</div>

      <div className="mx-5 my-[5px] text-[22px] font-normal text-[#7c7c7c]">{time}</div>

      <button
        onClick={openModal}
        className="transition-bg ml-5 skew-x-[-20deg] cursor-pointer rounded-[10px] border-2 border-[#ffca3e] bg-transparent px-5 py-2 text-[13px] font-bold text-[#ffca3e] shadow-md hover:bg-[#ffca3e] hover:text-[#1b1b1b]"
      >
        Подати заявку
      </button>
    </motion.div>
  )
}
