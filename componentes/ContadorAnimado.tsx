'use client'

import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'

interface ContadorAnimadoProps {
  de: number
  para: number
  sufixo: string
}

export function ContadorAnimado({ de, para, sufixo }: ContadorAnimadoProps) {
  const referencia = useRef<HTMLSpanElement>(null)
  const estaNaViewport = useInView(referencia, { once: true, amount: 0.5 })
  const [valorAtual, setValorAtual] = useState(de)

  useEffect(() => {
    const prefereReduzirMovimento = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefereReduzirMovimento) {
      setValorAtual(para)
      return
    }

    if (!estaNaViewport) return

    const controles = animate(de, para, {
      duration: 2.8,
      ease: 'easeOut',
      onUpdate: (valor) => setValorAtual(Math.round(valor)),
    })

    return () => controles.stop()
  }, [de, para, estaNaViewport])

  return (
    <span ref={referencia}>
      {valorAtual}
      {sufixo}
    </span>
  )
}
