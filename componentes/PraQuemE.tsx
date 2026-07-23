import { naoEParaQuemE, paraQuemE } from '@/dados/publicoAlvo'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function PraQuemE() {
  return (
    <section id="pra-quem" className="bg-fundoEscuro px-6 md:px-16 py-28">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl md:text-4xl font-bold mb-16 text-center text-white">
          Pra quem é (e pra quem não é)
        </h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold mb-5 text-noCiano">
              Pode te servir se você é...
            </h3>
            <ul className="space-y-4">
              {paraQuemE.map((item) => (
                <li key={item} className="flex gap-3 text-gray-300">
                  <span aria-hidden="true" className="text-noCiano">
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-semibold mb-5 text-gray-400">
              Provavelmente não é pra você se...
            </h3>
            <ul className="space-y-4">
              {naoEParaQuemE.map((item) => (
                <li key={item} className="flex gap-3 text-gray-400">
                  <span aria-hidden="true">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
