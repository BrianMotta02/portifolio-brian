import type { Metadata } from 'next'
import { Inter, Sora } from 'next/font/google'
import { Header } from '@/componentes/Header'
import { SinalDeFluxo } from '@/componentes/SinalDeFluxo'
import './globals.css'

const fonteCorpo = Inter({ subsets: ['latin'], variable: '--fonte-corpo' })
const fonteTitulo = Sora({ subsets: ['latin'], variable: '--fonte-titulo' })

export const metadata: Metadata = {
  title: 'Motta Systems: Automação, Integração de Sistemas e IA sob medida',
  description:
    'Motta Systems desenvolve automações, integrações entre sistemas e soluções com IA sob medida para pequenas, médias e grandes empresas.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${fonteCorpo.variable} ${fonteTitulo.variable} font-sans antialiased text-white`}>
        <Header />
        <SinalDeFluxo />
        {children}
      </body>
    </html>
  )
}
