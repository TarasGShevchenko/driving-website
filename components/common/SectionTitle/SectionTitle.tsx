'use client'

import React from 'react'
import { motion, MotionProps } from 'framer-motion'

interface SectionTitleProps extends MotionProps {
  children: React.ReactNode
}

export function SectionTitle({ children, ...props }: SectionTitleProps) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="my-10 text-center text-[36px] font-medium text-[#1B1B1B] sm:my-[40px] sm:text-[48px]"
      {...props}
    >
      {children}
    </motion.h2>
  )
}
