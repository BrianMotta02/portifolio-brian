import { naoEParaQuemE, paraQuemE } from '@/dados/publicoAlvo'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function PraQuemE() {
  return (
    <section id="pra-quem" className="px-6 md:px-16 py-24">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center">
          Pra quem é (e pra quem não é)
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-destaque">
              Pode te servir se você é...
            </h3>
            <ul className="space-y-3">
              {paraQuemE.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-500">
              Provavelmente não é pra você se...
            </h3>
            <ul className="space-y-3">
              {naoEParaQuemE.map((item) => (
                <li key={item} className="flex gap-2">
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
