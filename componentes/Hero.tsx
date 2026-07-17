import { montarLinkWhatsapp } from '@/dados/contato'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function Hero() {
  const linkWhatsapp = montarLinkWhatsapp('Oi! Vi seu portfólio e quero conversar sobre um projeto.')

  return (
    <section id="inicio" className="min-h-screen flex flex-col justify-center px-6 md:px-16">
      <AnimacaoAoRolar>
        <p className="text-destaque font-semibold uppercase tracking-wide mb-4">
          Automação, integração e IA aplicada ao seu negócio
        </p>
        <h1 className="font-titulo text-4xl md:text-6xl font-bold max-w-3xl mb-6">
          Seus sistemas não conversam entre si? Seu time perde horas em tarefa manual todo dia?
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mb-8">
          Desenvolvo automações, integrações entre sistemas e soluções com IA sob medida pro seu
          processo — pra pequenas, médias e grandes empresas.
        </p>
        <a
          href={linkWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-destaque text-white font-semibold px-8 py-4 rounded-full w-fit hover:bg-destaqueEscuro transition-colors"
        >
          Falar no WhatsApp
        </a>
      </AnimacaoAoRolar>
    </section>
  )
}
