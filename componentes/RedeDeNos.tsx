'use client'

import { motion, useMotionValue, useReducedMotion } from 'framer-motion'
import type { MouseEvent } from 'react'

const NOS = [
  { id: 'no-1', cx: 80, cy: 100, cor: '#22d3ee' },
  { id: 'no-2', cx: 260, cy: 180, cor: '#8b5cf6' },
  { id: 'no-3', cx: 460, cy: 90, cor: '#22d3ee' },
  { id: 'no-4', cx: 340, cy: 340, cor: '#8b5cf6' },
  { id: 'no-5', cx: 600, cy: 260, cor: '#22d3ee' },
  { id: 'no-6', cx: 140, cy: 320, cor: '#22d3ee' },
]

const LINHAS = [
  { de: NOS[0], para: NOS[1] },
  { de: NOS[1], para: NOS[2] },
  { de: NOS[1], para: NOS[3] },
  { de: NOS[3], para: NOS[5] },
  { de: NOS[2], para: NOS[4] },
  { de: NOS[3], para: NOS[4] },
]

export function RedeDeNos() {
  const prefereReduzirMovimento = useReducedMotion()
  const deslocamentoX = useMotionValue(0)
  const deslocamentoY = useMotionValue(0)

  function aoMoverMouse(evento: MouseEvent<SVGSVGElement>) {
    if (prefereReduzirMovimento) return
    const retangulo = evento.currentTarget.getBoundingClientRect()
    deslocamentoX.set((evento.clientX - retangulo.left - retangulo.width / 2) / 50)
    deslocamentoY.set((evento.clientY - retangulo.top - retangulo.height / 2) / 50)
  }

  return (
    <svg
      data-testid="rede-de-nos"
      aria-hidden="true"
      onMouseMove={aoMoverMouse}
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 700 420"
      preserveAspectRatio="xMidYMid slice"
    >
      <motion.g style={{ x: deslocamentoX, y: deslocamentoY }}>
        {LINHAS.map((linha) => (
          <line
            key={`${linha.de.id}-${linha.para.id}`}
            x1={linha.de.cx}
            y1={linha.de.cy}
            x2={linha.para.cx}
            y2={linha.para.cy}
            stroke="#4F46E5"
            strokeOpacity={0.4}
            strokeWidth={1}
          />
        ))}
        {NOS.map((no) => (
          <motion.circle
            key={no.id}
            cx={no.cx}
            cy={no.cy}
            r={4}
            fill={no.cor}
            animate={prefereReduzirMovimento ? undefined : { cy: [no.cy, no.cy - 8, no.cy] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </motion.g>
    </svg>
  )
}
