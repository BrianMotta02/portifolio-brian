import { casos } from '@/dados/casos'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function Cases() {
  return (
    <section id="cases" className="px-6 md:px-16 py-24 bg-gray-50">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center">Cases</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {casos.map((caso) => (
            <div key={caso.id} className="bg-white rounded-2xl p-8 shadow-sm">
              <p className="text-xs uppercase tracking-wide text-destaque font-semibold mb-2">
                {caso.categoria}
              </p>
              <h3 className="text-lg font-semibold mb-3">{caso.titulo}</h3>
              <p className="text-gray-600 text-sm mb-4">{caso.descricao}</p>
              <p className="text-sm font-medium">{caso.resultado}</p>
            </div>
          ))}
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
