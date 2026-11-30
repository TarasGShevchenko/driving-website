'use client'

import { ReactNode } from 'react'
import { motion, MotionProps } from 'framer-motion'

interface ParagraphProps extends MotionProps {
  children: ReactNode
}

export function Paragraph({ children, ...props }: ParagraphProps) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 }}
      {...props}
    >
      {children}
    </motion.p>
  )
}
