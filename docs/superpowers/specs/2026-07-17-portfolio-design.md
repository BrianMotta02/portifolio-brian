# Portfólio pessoal de serviços de tecnologia — Design

## 1. Objetivo & Posicionamento

Site pessoal, página única, moderno e fluido, para atrair pequenas, médias e
grandes empresas (qualquer segmento) que precisem de integração de sistemas,
automação de processos, agentes/IA aplicada ou desenvolvimento de sistemas
sob medida (CRM/ERP).

Posicionamento de mensagem: focar na dor ("seus sistemas não conversam entre
si" / "processo manual repetitivo consome tempo da equipe") em vez de "faço
qualquer tipo de projeto de dev". O portfólio de cases já demonstra a
variedade de segmentos/portes atendidos, sem precisar dizer isso
explicitamente na copy.

Autor/operação: solo (freelancer), sem sócios. Seção "Sobre mim" em primeira
pessoa.

Observação de risco (não bloqueante, responsabilidade do autor): o autor é
CLT em empresa cuja área de atuação (integração ERP/automação) é próxima da
proposta deste site. Vale revisar cláusulas contratuais de exclusividade/
não-concorrência antes de divulgar publicamente e comercializar os serviços.

## 2. Estrutura da página (seções, em ordem)

1. **Hero** — frase de impacto sobre a dor central, CTA para WhatsApp,
   elemento visual/animado de destaque. Pode citar IA como diferencial já
   aqui (ex: "automação e IA aplicada ao seu negócio").
2. **Pra quem é / pra quem não é** — qualifica o lead rapidamente (inspirado
   no padrão observado em https://chiarelli.dev/).
3. **Serviços** — 4 categorias, cada uma com preço "a partir de R$X" (sem
   prazo fixo comprometido nesta fase inicial):
   - Integração de Sistemas
   - Automação/RPA
   - Agentes de IA (extração inteligente de dados, assistentes, automações
     com IA aplicada a processos de negócio)
   - Desenvolvimento de CRM/ERP e sistemas sob medida
4. **Como funciona** — passo a passo simples (contato → escopo → desenvolvimento → entrega).
5. **Cases** — projetos reais do autor (experiência em Unimed Litoral e
   Grupo Koch), **generalizados/anonimizados**: sem nome da empresa, sem
   nomes internos de sistemas ou objetos (ex: não citar `SP_KOCH_*`, nome de
   ERP interno, nome do sistema de saúde). Descrever pelo problema resolvido
   + tecnologia usada, ex.: "OCR de nota fiscal recebida por e-mail com
   integração automática ao ERP" em vez do nome real do projeto. Cada case
   deve trazer métrica de impacto quando possível (horas economizadas,
   redução de tempo de processo, valor estimado). Para cases de sistemas
   (CRM/ERP), incluir mockup visual estilizado (ex: print ilustrado de
   dashboard/tela do sistema); para automações, mockup tipo "fluxo antes →
   depois".
6. **Sobre mim** — trajetória, stack técnica, pode reforçar IA como
   diferencial pessoal.
7. **Contato** — CTA final, WhatsApp como único canal de contato (link
   `wa.me`), sem formulário na v1.

## 3. Visual e Motion

- Base clara/moderna: fundo predominantemente claro, tipografia forte e
  limpa (ex.: Inter/Sora), paleta com 1 cor de destaque vibrante + neutros.
- Toques "tech" pontuais (não o site inteiro): 1–2 blocos com efeito
  "código digitando" ou diagrama "antes → depois", concentrados nas seções
  de Serviços/Cases.
- Motion: transições suaves ao rolar a página (fade/slide de elementos
  entrando na tela), micro-interações em botões/cards. Sem exagero que
  comprometa performance.
- Ilustrações: ícones/ilustrações customizadas em estilo flat/moderno por
  serviço, em vez de fotos de banco de imagem. Mockups estilizados nos
  cases (ver seção 2, item 5).
- Sem modo escuro obrigatório na v1 (não foi pedido).

## 4. Stack técnica e estrutura

- Next.js (App Router) + Tailwind CSS + Framer Motion.
- Deploy gratuito na Vercel.
- Página única dividida em componentes: `Hero`, `PraQuemE`, `Servicos`,
  `ComoFunciona`, `Cases`, `SobreMim`, `Contato`.
- Sem backend/banco de dados na v1 — CTA principal é link direto para
  WhatsApp (`wa.me/...`), sem formulário de contato nesta fase.
- Convenção de código: variáveis em português, camelCase (ex.:
  `exemploBrian`).

## 5. Em aberto / próximos passos

- **Nome da marca/empresa**: ainda não definido. Pode ser discutido durante
  a implementação ou antes dela.
- **Paleta de cor específica**: não definida com precisão (só a direção
  "1 cor de destaque vibrante + neutros claros"); pode ser refinada durante
  a implementação/mockup visual.
- **Conteúdo exato dos cases**: autor tem lista de projetos reais (Unimed
  Litoral e Grupo Koch) a serem generalizados/anonimizados; textos finais de
  cada case serão redigidos na fase de implementação, seguindo a regra de
  anonimização da seção 2.
