import { ReactNode } from 'react'

interface CardBadgeProps {
  children: ReactNode
}

export function CardBadge({ children }: CardBadgeProps) {
  return (
    <div className="mx-5 my-2 inline-flex h-[50px] w-[180px] skew-x-[-20deg] items-center justify-center rounded-[10px] bg-[#ffca3e] shadow-sm">
      <span className="text-[18px] font-extrabold text-[#1b1b1b] uppercase">{children}</span>
    </div>
  )
}
