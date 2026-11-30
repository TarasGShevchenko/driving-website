'use client'

import { ReactNode } from 'react'
import { motion, MotionProps } from 'framer-motion'

interface ParagraphProps extends MotionProps {
  children: ReactNode
}

export function PageContainer({ children, ...props }: ParagraphProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-32"
      {...props}
    >
      {children}
    </motion.div>
  )
}
