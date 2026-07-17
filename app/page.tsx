import { Hero } from '@/componentes/Hero'
import { PraQuemE } from '@/componentes/PraQuemE'
import { Servicos } from '@/componentes/Servicos'
import { ComoFunciona } from '@/componentes/ComoFunciona'
import { Cases } from '@/componentes/Cases'
import { SobreMim } from '@/componentes/SobreMim'
import { Contato } from '@/componentes/Contato'

export default function Home() {
  return (
    <main>
      <Hero />
      <PraQuemE />
      <Servicos />
      <ComoFunciona />
      <Cases />
      <SobreMim />
      <Contato />
    </main>
  )
}
