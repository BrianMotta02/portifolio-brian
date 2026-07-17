import { etapasComoFunciona } from '@/dados/comoFunciona'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { LinhaDoProgresso } from './LinhaDoProgresso'

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="px-6 md:px-16 py-24">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center">Como funciona</h2>
        <LinhaDoProgresso>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {etapasComoFunciona.map((etapa) => (
              <div key={etapa.numero}>
                <p className="text-destaque font-bold text-2xl mb-2">{etapa.numero}</p>
                <h3 className="font-semibold mb-2">{etapa.titulo}</h3>
                <p className="text-gray-600 text-sm">{etapa.descricao}</p>
              </div>
            ))}
          </div>
        </LinhaDoProgresso>
      </AnimacaoAoRolar>
    </section>
  )
}
