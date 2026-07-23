import { casos } from '@/dados/casos'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { ContadorAnimado } from './ContadorAnimado'

export function Cases() {
  return (
    <section id="cases" className="bg-fundoEscuro px-6 md:px-16 py-28">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl md:text-4xl font-bold mb-16 text-center text-white">
          Cases
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {casos.map((caso) => (
            <div
              key={caso.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
            >
              <p className="text-xs uppercase tracking-wide text-destaque font-semibold mb-2">
                {caso.categoria}
              </p>
              <h3 className="text-lg font-semibold mb-3 text-white">{caso.titulo}</h3>
              <p className="text-gray-300 text-sm mb-4">{caso.descricao}</p>
              {caso.metrica ? (
                <p className="text-2xl font-bold text-white">
                  <ContadorAnimado
                    de={caso.metrica.de}
                    para={caso.metrica.para}
                    sufixo={caso.metrica.sufixo}
                  />
                  <span className="block text-sm font-normal text-gray-400 mt-1">
                    {caso.metrica.rotulo}
                  </span>
                </p>
              ) : (
                <p className="text-sm font-medium text-white">{caso.resultado}</p>
              )}
            </div>
          ))}
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
