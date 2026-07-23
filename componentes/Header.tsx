import { montarLinkWhatsapp } from '@/dados/contato'
import { Logo } from './Logo'

const linksDeNavegacao = [
  { href: '#servicos', rotulo: 'Serviços' },
  { href: '#como-funciona', rotulo: 'Como funciona' },
  { href: '#cases', rotulo: 'Cases' },
  { href: '#sobre-mim', rotulo: 'Sobre' },
]

export function Header() {
  const linkWhatsapp = montarLinkWhatsapp('Oi! Vi seu portfólio e quero conversar sobre um projeto.')

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-fundoEscuro/80 backdrop-blur-md">
      <div className="flex h-20 items-center justify-between px-6 md:px-16">
        <a href="#inicio" className="flex items-center gap-2">
          <Logo tamanho={40} />
          <span className="text-base font-bold tracking-wide text-white">Motta Systems</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {linksDeNavegacao.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
            >
              {link.rotulo}
            </a>
          ))}
        </nav>
        <a
          href={linkWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-destaque px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-destaqueEscuro"
        >
          Falar no WhatsApp
        </a>
      </div>
    </header>
  )
}
