'use client'

import { useEffect, useState } from 'react'
import { servicos } from '@/dados/servicos'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { NotebookServicos } from './NotebookServicos'
import { RedeDeNos } from './RedeDeNos'

export function Servicos() {
  const [servicoAtivoId, setServicoAtivoId] = useState(servicos[0].id)

  useEffect(() => {
    let idDoQuadro: number | null = null

    function servicoMaisProximoDoCentro() {
      const centroDaTela = window.innerHeight / 2
      let idMaisProximo = servicos[0].id
      let menorDistancia = Infinity

      servicos.forEach((servico) => {
        const elemento = document.getElementById(`servico-${servico.id}`)
        if (!elemento) return
        const retangulo = elemento.getBoundingClientRect()
        const centroDoCartao = retangulo.top + retangulo.height / 2
        const distancia = Math.abs(centroDoCartao - centroDaTela)
        if (distancia < menorDistancia) {
          menorDistancia = distancia
          idMaisProximo = servico.id
        }
      })

      setServicoAtivoId(idMaisProximo)
      idDoQuadro = null
    }

    function aoRolar() {
      if (idDoQuadro === null) {
        idDoQuadro = requestAnimationFrame(servicoMaisProximoDoCentro)
      }
    }

    servicoMaisProximoDoCentro()
    window.addEventListener('scroll', aoRolar, { passive: true })

    return () => {
      window.removeEventListener('scroll', aoRolar)
      if (idDoQuadro !== null) cancelAnimationFrame(idDoQuadro)
    }
  }, [])

  return (
    <section id="servicos" className="relative bg-fundoEscuro px-6 md:px-16 py-28">
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <RedeDeNos />
      </div>
      <div className="relative z-10">
        <AnimacaoAoRolar>
          <h2 className="font-titulo text-3xl md:text-4xl font-bold mb-16 text-center text-white">
            Serviços
          </h2>
        </AnimacaoAoRolar>
        <div className="sticky top-20 z-20 mb-6 flex justify-center lg:hidden">
          <NotebookServicos servicoAtivoId={servicoAtivoId} compacto />
        </div>
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="flex flex-col gap-6">
            {servicos.map((servico) => (
              <div
                key={servico.id}
                id={`servico-${servico.id}`}
                role="button"
                tabIndex={0}
                onClick={() => setServicoAtivoId(servico.id)}
                onKeyDown={(evento) => {
                  if (evento.key === 'Enter' || evento.key === ' ') {
                    evento.preventDefault()
                    setServicoAtivoId(servico.id)
                  }
                }}
                className={`cursor-pointer rounded-2xl border p-8 backdrop-blur-sm transition-colors ${
                  servico.id === servicoAtivoId
                    ? 'border-destaque/60 bg-white/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <h3 className="text-xl font-semibold mb-3 text-white">{servico.titulo}</h3>
                <p className="text-gray-300 mb-4">{servico.descricao}</p>
                <p className="text-destaque font-semibold">{servico.precoApartirDe}</p>
              </div>
            ))}
          </div>
          <div className="hidden lg:block">
            <div className="sticky top-28 flex justify-center">
              <NotebookServicos servicoAtivoId={servicoAtivoId} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
