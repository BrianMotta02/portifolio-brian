import { servicos } from '@/dados/servicos'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { RedeDeNos } from './RedeDeNos'

export function Servicos() {
  return (
    <section id="servicos" className="relative overflow-hidden bg-fundoEscuro px-6 md:px-16 py-24">
      <div className="absolute inset-0 opacity-30">
        <RedeDeNos />
      </div>
      <div className="relative z-10">
        <AnimacaoAoRolar>
          <h2 className="font-titulo text-3xl font-bold mb-12 text-center text-white">Serviços</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {servicos.map((servico) => (
              <div
                key={servico.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-shadow hover:border-destaque/60 hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]"
              >
                <h3 className="text-xl font-semibold mb-3 text-white">{servico.titulo}</h3>
                <p className="text-gray-300 mb-4">{servico.descricao}</p>
                <p className="text-destaque font-semibold">{servico.precoApartirDe}</p>
              </div>
            ))}
          </div>
        </AnimacaoAoRolar>
      </div>
    </section>
  )
}
