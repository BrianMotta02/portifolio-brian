import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function SobreMim() {
  return (
    <section id="sobre-mim" className="px-6 md:px-16 py-24 max-w-3xl mx-auto">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-6">Sobre mim</h2>
        <p className="text-gray-600 mb-4">
          Sou desenvolvedor com experiência em automação de processos, integração entre sistemas
          (ERP, CRM, sistemas internos) e, mais recentemente, aplicação de IA em fluxos de
          trabalho reais.
        </p>
        <p className="text-gray-600 mb-4">
          Atuo direto do início ao fim de cada projeto — do entendimento do processo até o sistema
          rodando em produção — sem intermediários.
        </p>
        <p className="text-gray-600">
          Stack: Node.js, Python, Oracle/SQL, integrações SOAP/REST, RPA, IA generativa aplicada a
          extração e automação de documentos.
        </p>
      </AnimacaoAoRolar>
    </section>
  )
}
