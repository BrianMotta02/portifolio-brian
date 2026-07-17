'use client'

import { useEffect, useState } from 'react'
import { animate } from 'framer-motion'

interface ContadorAnimadoProps {
  de: number
  para: number
  sufixo: string
}

export function ContadorAnimado({ de, para, sufixo }: ContadorAnimadoProps) {
  const [valorAtual, setValorAtual] = useState(de)

  useEffect(() => {
    const prefereReduzirMovimento = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefereReduzirMovimento) {
      setValorAtual(para)
      return
    }

    const controles = animate(de, para, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (valor) => setValorAtual(Math.round(valor)),
    })

    return () => controles.stop()
  }, [de, para])

  return (
    <span>
      {valorAtual}
      {sufixo}
    </span>
  )
}
