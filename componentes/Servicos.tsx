import { servicos } from '@/dados/servicos'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function Servicos() {
  return (
    <section id="servicos" className="px-6 md:px-16 py-24 bg-gray-50">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center">Serviços</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {servicos.map((servico) => (
            <div key={servico.id} className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-semibold mb-3">{servico.titulo}</h3>
              <p className="text-gray-600 mb-4">{servico.descricao}</p>
              <p className="text-destaque font-semibold">{servico.precoApartirDe}</p>
            </div>
          ))}
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
