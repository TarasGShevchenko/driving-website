'use client'

import { ReactNode } from 'react'
import { motion, MotionProps } from 'framer-motion'

interface ParagraphProps extends MotionProps {
  children: ReactNode
}

export function ParagraphWrapper({ children, ...props }: ParagraphProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="mx-auto mt-6 flex max-w-4xl flex-col items-center space-y-6 px-2 text-center text-base leading-relaxed text-zinc-600 sm:text-lg"
      {...props}
    >
      {children}
    </motion.div>
  )
}
