import { montarLinkWhatsapp } from '@/dados/contato'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { RedeDeNos } from './RedeDeNos'

export function Contato() {
  const linkWhatsapp = montarLinkWhatsapp(
    'Oi! Tenho um processo/ideia que quero automatizar ou transformar em sistema.'
  )

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-fundoEscuro px-6 md:px-16 py-32 text-white text-center"
    >
      <RedeDeNos />
      <div className="relative z-10">
        <AnimacaoAoRolar>
          <h2 className="font-titulo text-3xl md:text-5xl font-bold mb-4 max-w-3xl mx-auto">
            Tem um processo manual ou ideia de sistema pra construir?
          </h2>
          <p className="text-gray-300 mb-8 text-lg">Vamos conversar.</p>
          <a
            href={linkWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block animate-pulse bg-destaque text-white font-semibold px-8 py-4 rounded-full hover:bg-destaqueEscuro transition-colors shadow-[0_0_30px_rgba(79,70,229,0.6)]"
          >
            Falar no WhatsApp
          </a>
        </AnimacaoAoRolar>
      </div>
    </section>
  )
}
