'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface AnimacaoAoRolarProps {
  children: ReactNode
}

export function AnimacaoAoRolar({ children }: AnimacaoAoRolarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
