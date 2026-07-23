import { etapasComoFunciona } from '@/dados/comoFunciona'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { LinhaDoProgresso } from './LinhaDoProgresso'

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="bg-fundoEscuro px-6 md:px-16 py-28">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl md:text-4xl font-bold mb-16 text-center text-white">
          Como funciona
        </h2>
        <LinhaDoProgresso>
          <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {etapasComoFunciona.map((etapa) => (
              <div key={etapa.numero}>
                <p className="text-noCiano font-bold text-2xl mb-2">{etapa.numero}</p>
                <h3 className="font-semibold mb-2 text-white">{etapa.titulo}</h3>
                <p className="text-gray-400 text-sm">{etapa.descricao}</p>
              </div>
            ))}
          </div>
        </LinhaDoProgresso>
      </AnimacaoAoRolar>
    </section>
  )
}
