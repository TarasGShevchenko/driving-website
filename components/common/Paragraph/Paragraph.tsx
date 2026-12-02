import { ReactNode } from 'react'
import { MotionProps } from 'framer-motion'

import { Reveal } from '../Reveal'

interface ParagraphProps extends MotionProps {
  children: ReactNode
}

export function Paragraph({ children, ...props }: ParagraphProps) {
  return (
    <Reveal as="p" delay={0.1} {...props}>
      {children}
    </Reveal>
  )
}
