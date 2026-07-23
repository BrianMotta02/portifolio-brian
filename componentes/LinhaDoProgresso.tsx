'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'

interface LinhaDoProgressoProps {
  children: ReactNode
}

export function LinhaDoProgresso({ children }: LinhaDoProgressoProps) {
  const referenciaSecao = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: referenciaSecao,
    offset: ['start end', 'end start'],
  })
  const comprimentoDaLinha = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={referenciaSecao} className="relative">
      <svg
        data-testid="linha-do-progresso"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-8 hidden h-1 w-full md:block"
        viewBox="0 0 100 1"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="0.5" x2="100" y2="0.5" stroke="#ffffff" strokeOpacity="0.15" strokeWidth="1" />
        <motion.line
          x1="0"
          y1="0.5"
          x2="100"
          y2="0.5"
          stroke="#4F46E5"
          strokeWidth="1"
          style={{ pathLength: comprimentoDaLinha }}
        />
      </svg>
      {children}
    </div>
  )
}
