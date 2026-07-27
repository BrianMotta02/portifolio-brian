'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

const secoes = [
  { id: 'inicio', rotulo: 'Início' },
  { id: 'pra-quem', rotulo: 'Pra quem é' },
  { id: 'servicos', rotulo: 'Serviços' },
  { id: 'como-funciona', rotulo: 'Como funciona' },
  { id: 'cases', rotulo: 'Cases' },
  { id: 'sobre-mim', rotulo: 'Sobre nós' },
  { id: 'contato', rotulo: 'Contato' },
]

export function SinalDeFluxo() {
  const prefereReduzirMovimento = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const topoDoSinal = useTransform(scrollYProgress, [0, 1], ['4%', '96%'])
  const [secaoAtiva, setSecaoAtiva] = useState('inicio')

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const secaoVisivel = entradas.find((entrada) => entrada.isIntersecting)
        if (secaoVisivel) setSecaoAtiva(secaoVisivel.target.id)
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )

    secoes.forEach((secao) => {
      const elemento = document.getElementById(secao.id)
      if (elemento) observador.observe(elemento)
    })

    return () => observador.disconnect()
  }, [])

  return (
    <nav
      aria-label="Navegação por seção"
      className="pointer-events-none fixed inset-y-0 left-6 z-40 hidden lg:block"
    >
      <div className="relative h-full">
        <div className="absolute left-1/2 top-[4%] bottom-[4%] w-0.5 -translate-x-1/2 rounded-full bg-white/15" />
        {!prefereReduzirMovimento && (
          <motion.div
            aria-hidden="true"
            data-testid="sinal-de-fluxo-no"
            className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-noCiano shadow-[0_0_18px_6px_rgba(34,211,238,0.7)]"
            style={{ top: topoDoSinal }}
          />
        )}
        <ul className="pointer-events-auto relative flex h-full flex-col justify-between py-[4%]">
          {secoes.map((secao) => {
            const ativa = secaoAtiva === secao.id
            return (
              <li key={secao.id} className="group relative flex items-center">
                <a href={`#${secao.id}`} className="relative block py-1">
                  <span
                    className={`block h-2 w-2 rounded-full border transition-colors ${
                      ativa
                        ? 'border-noCiano bg-noCiano shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]'
                        : 'border-white/40 bg-fundoEscuro group-hover:border-white/70'
                    }`}
                  />
                  <span
                    className={`absolute left-full top-1/2 ml-3 -translate-y-1/2 whitespace-nowrap text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100 ${
                      ativa ? 'text-white' : 'text-gray-400'
                    }`}
                  >
                    {secao.rotulo}
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
