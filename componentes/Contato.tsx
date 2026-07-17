import { montarLinkWhatsapp } from '@/dados/contato'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function Contato() {
  const linkWhatsapp = montarLinkWhatsapp(
    'Oi! Tenho um processo/ideia que quero automatizar ou transformar em sistema.'
  )

  return (
    <section id="contato" className="px-6 md:px-16 py-24 bg-gray-900 text-white text-center">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-4">
          Tem um processo manual ou ideia de sistema pra construir?
        </h2>
        <p className="text-gray-300 mb-8">Vamos conversar.</p>
        <a
          href={linkWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-destaque text-white font-semibold px-8 py-4 rounded-full hover:bg-destaqueEscuro transition-colors"
        >
          Falar no WhatsApp
        </a>
      </AnimacaoAoRolar>
    </section>
  )
}
