import { ReactNode } from 'react'
import { MotionProps } from 'framer-motion'

import { Reveal } from '../Reveal'

interface SectionTitleProps extends MotionProps {
  children: ReactNode
}

export function SectionTitle({ children, ...props }: SectionTitleProps) {
  return (
    <Reveal
      as="h2"
      className="my-10 text-center text-[36px] font-medium text-[#1B1B1B] sm:my-[40px] sm:text-[48px]"
      {...props}
    >
      {children}
    </Reveal>
  )
}
