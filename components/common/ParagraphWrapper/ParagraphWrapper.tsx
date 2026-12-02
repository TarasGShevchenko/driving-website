import { ReactNode } from 'react'
import { MotionProps } from 'framer-motion'

import { Reveal } from '../Reveal'

interface ParagraphProps extends MotionProps {
  children: ReactNode
}

export function ParagraphWrapper({ children, ...props }: ParagraphProps) {
  return (
    <Reveal
      delay={0.2}
      className="mx-auto mt-6 flex max-w-4xl flex-col items-center space-y-6 px-2 text-center text-base leading-relaxed text-zinc-600 sm:text-lg"
      {...props}
    >
      {children}
    </Reveal>
  )
}
