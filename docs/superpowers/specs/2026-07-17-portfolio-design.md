# Portfólio pessoal de serviços de tecnologia — Design

**Marca:** Motta Systems (ver seção 6).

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

- ~~Nome da marca/empresa~~ — resolvido, ver seção 6: **Motta Systems**.
- ~~Conteúdo exato dos cases~~ — resolvido e implementado (v1 já no ar).
- **Paleta de cor**: base mantida (`#4F46E5`/`#4338CA`), mas ver seção 6 para
  a paleta escura complementar usada nas seções de fundo escuro.
- Riqueza visual adicional além do que está na seção 6 (ex: mais variações
  de ilustração) pode ser refinada em uma v3 futura, sem necessidade
  imediata.

## 6. Redesign visual v2 — "Canvas tech escuro + conteúdo claro" (aprovado em 2026-07-17)

A v1 (implementada e publicada) seguiu a seção 3 (base clara em todas as
seções). Após ver o resultado rodando, o autor achou o visual básico demais
e pediu um sistema visual mais estiloso e interativo. Esta seção **substitui
a seção 3** como direção visual vigente.

**Marca:** Motta Systems (nome escolhido entre várias opções — ver histórico
da conversa; testado contra o critério "soa bem numa frase tipo 'fechamos
contrato com a Motta Systems'").

**Conceito:** alternância de seções de fundo escuro (com o motivo visual de
rede de nós conectados — reforça literalmente a proposta de "integração de
sistemas") e seções de fundo claro (como respiro visual), em vez de um site
inteiro claro ou inteiro escuro.

| Seção | Fundo | Elemento interativo/visual |
|---|---|---|
| Hero | Escuro (`#0b0b14`), rede de nós SVG animada | Nós reagem sutilmente ao movimento do mouse (parallax leve) |
| Pra quem é | Claro (mantém v1) | — |
| Serviços | Escuro, mesma linguagem de nós | Cards com borda que acende (glow) no hover; linhas finas conectando os cards, tipo circuito |
| Como funciona | Claro (mantém v1) | Linha de progresso que se desenha (SVG path animado) conforme o usuário rola a página, ligando as 4 etapas em sequência |
| Cases | Escuro | Métricas numéricas dos resultados (ex.: "3h → 2h") com efeito de contagem animada ao entrar na viewport |
| Sobre mim | Claro (mantém v1) | — |
| Contato | Escuro, rede de nós (fecha o site como abriu) | Botão de WhatsApp com pulso/glow discreto e contínuo |

**Paleta escura complementar:** fundo `#0b0b14`/`#0f1029`, nós/linhas em tons
de indigo/roxo/ciano (`#4F46E5`, `#8b5cf6`, `#22d3ee`), texto branco/cinza
claro sobre o fundo escuro. Cor de destaque `#4F46E5` mantida como fio
condutor entre seções claras e escuras.

**Motion/interatividade:**
- Rede de nós: SVG com linhas e círculos, leve animação contínua (não
  dependente de scroll) + resposta sutil ao mouse no Hero/Contato.
- Cards (Serviços/Cases): glow de borda no hover via Tailwind/Framer Motion,
  sem necessidade de JS além do já usado.
- Linha de progresso em Como Funciona: SVG `path` com `strokeDashoffset`
  animado por scroll (Framer Motion `useScroll`/`useTransform`).
- Contagem numérica em Cases: hook simples de animação de número ao entrar
  na viewport (reaproveita o gatilho de `whileInView` já usado em
  `AnimacaoAoRolar`).

**Acessibilidade/performance a observar na implementação:** contraste de
texto branco sobre fundo escuro (`#0b0b14`) deve atender contraste mínimo
AA; animações contínuas (rede de nós, glow) devem respeitar
`prefers-reduced-motion` e não pesar o Lighthouse/performance da página.
