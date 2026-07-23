import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function SobreMim() {
  return (
    <section id="sobre-mim" className="bg-fundoEscuro px-6 md:px-16 py-28">
      <AnimacaoAoRolar>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-titulo text-3xl md:text-4xl font-bold mb-8 text-white">Sobre mim</h2>
          <p className="text-gray-300 mb-4 text-lg">
            Sou desenvolvedor com experiência em automação de processos, integração entre sistemas
            (ERP, CRM, sistemas internos) e, mais recentemente, aplicação de IA em fluxos de
            trabalho reais.
          </p>
          <p className="text-gray-300 mb-4 text-lg">
            Atuo direto do início ao fim de cada projeto, do entendimento do processo até o sistema
            rodando em produção, sem intermediários.
          </p>
          <p className="text-gray-400">
            Stack: Node.js, Python, Oracle/SQL, integrações SOAP/REST, RPA, IA generativa aplicada a
            extração e automação de documentos.
          </p>
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
