# Redesign Visual v2 — Motta Systems Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Aplicar o redesign visual v2 descrito em `docs/superpowers/specs/2026-07-17-portfolio-design.md` (seção 6) sobre o site já publicado: marca "Motta Systems", alternância de seções escuras (tema de rede de nós conectados) e claras, e elementos interativos (parallax sutil no mouse, glow em hover, linha de progresso animada por rolagem, contador animado em um case).

**Architecture:** Dois componentes novos e reutilizáveis (`RedeDeNos`, fundo SVG animado; `ContadorAnimado`, número que anima de um valor a outro) mais um wrapper de scroll (`LinhaDoProgresso`). Os componentes de seção existentes (Hero, Servicos, Cases, Contato) passam a usar fundo escuro + `RedeDeNos`; ComoFunciona passa a usar `LinhaDoProgresso`. Nenhuma mudança de conteúdo/copy — só camada visual.

**Tech Stack:** Mesmo do site atual — Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Vitest/Testing Library.

## Global Constraints

- Marca: **Motta Systems** — aparece no `<title>`/metadata (`app/layout.tsx`) e como selo visual no Hero.
- Paleta escura nova (adicionar ao `tailwind.config.ts`, mantendo a paleta clara existente):
  `fundoEscuro` `#0b0b14`, `fundoEscuroAlt` `#0f1029`, `noRoxo` `#8b5cf6`, `noCiano` `#22d3ee`.
  `destaque` `#4F46E5` / `destaqueEscuro` `#4338CA` continuam sendo usados como antes.
- Seções com fundo escuro + tema de rede de nós: **Hero, Serviços, Cases, Contato**.
  Seções que continuam com fundo claro: **Pra quem é, Como funciona, Sobre mim**.
- `RedeDeNos` deve respeitar `prefers-reduced-motion`: sem animação contínua dos nós
  nem resposta ao mouse quando o usuário preferir menos movimento.
- `ContadorAnimado` só é usado no case que já tem métrica numérica real (redução de
  processo manual, 3h → 2h). Os outros 3 cases continuam mostrando o texto de
  `resultado` como está hoje — **não inventar números novos pros outros cases**.
- Simplificação deliberada: a seção Serviços **não** terá linhas literais conectando
  os cards (isso quebraria em layouts responsivos); em vez disso reaproveita o
  componente `RedeDeNos` em baixa opacidade como pano de fundo, mantendo a
  linguagem visual de rede sem fragilidade de posicionamento absoluto entre cards.
- Variáveis/funções/componentes em português, camelCase (ex.: `RedeDeNos`,
  `ContadorAnimado`, `aoMoverMouse`, `prefereReduzirMovimento`).
- Nenhuma mudança de copy/texto além do selo de marca no Hero e do metadata —
  todo o conteúdo (headlines, serviços, cases, etc.) permanece o mesmo já publicado.

---

### Task 1: Paleta escura no Tailwind

**Files:**
- Modify: `tailwind.config.ts`

**Interfaces:**
- Produces: classes utilitárias `bg-fundoEscuro`, `bg-fundoEscuroAlt`, `text-noRoxo`,
  `text-noCiano` (e variantes `border-`/`fill-` etc.) — usadas pelas Tasks 4–11.

- [ ] **Step 1: Adicionar as cores ao `theme.extend.colors`**

Abra `tailwind.config.ts` (criado na Task 1 do plano anterior) e troque o bloco
`colors` por:

```ts
      colors: {
        destaque: '#4F46E5',
        destaqueEscuro: '#4338CA',
        fundoEscuro: '#0b0b14',
        fundoEscuroAlt: '#0f1029',
        noRoxo: '#8b5cf6',
        noCiano: '#22d3ee',
      },
```

- [ ] **Step 2: Verificar que o build ainda passa**

Run: `npm run build`
Expected: `Compiled successfully`

- [ ] **Step 3: Commit**

```bash
git add tailwind.config.ts
git commit -m "feat: add dark palette tokens for v2 redesign"
```

---

### Task 2: Marca Motta Systems no metadata

**Files:**
- Modify: `app/layout.tsx`

- [ ] **Step 1: Atualizar o objeto `metadata`**

Em `app/layout.tsx`, troque o `metadata` existente por:

```tsx
export const metadata: Metadata = {
  title: 'Motta Systems — Automação, Integração de Sistemas e IA sob medida',
  description:
    'Motta Systems desenvolve automações, integrações entre sistemas e soluções com IA sob medida para pequenas, médias e grandes empresas.',
}
```

- [ ] **Step 2: Verificar que o build ainda passa**

Run: `npm run build`
Expected: `Compiled successfully`

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: update site metadata to Motta Systems branding"
```

---

### Task 3: Mock de `matchMedia` no ambiente de testes

**Files:**
- Modify: `vitest.setup.ts`

**Interfaces:**
- Produces: `window.matchMedia` disponível em todo teste (necessário pro
  `useReducedMotion` do Framer Motion usado nas Tasks 4 e 8 — sem isso, esses
  componentes derrubam qualquer teste que os renderize).

- [ ] **Step 1: Adicionar o mock de `matchMedia`**

Abra `vitest.setup.ts` (criado na Task 2 do plano anterior) e adicione, após o
mock de `IntersectionObserver` já existente:

```ts
if (!window.matchMedia) {
  // @ts-expect-error - polyfill simplificado só pro ambiente de teste
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })
}
```

- [ ] **Step 2: Rodar a suíte completa pra garantir que nada quebrou**

Run: `npm run test`
Expected: todos os testes existentes continuam passando (14 arquivos, 20 testes).

- [ ] **Step 3: Commit**

```bash
git add vitest.setup.ts
git commit -m "test: add matchMedia mock for reduced-motion support"
```

---

### Task 4: Componente `RedeDeNos` (fundo de rede animada)

**Files:**
- Create: `componentes/RedeDeNos.tsx`
- Test: `componentes/RedeDeNos.test.tsx`

**Interfaces:**
- Produces: `RedeDeNos()` — componente sem props, renderiza um `<svg>` de fundo
  full-bleed com `data-testid="rede-de-nos"`. Usado pelas Tasks 5, 6 e 7 (Hero,
  Contato, Servicos).

- [ ] **Step 1: Escrever o teste primeiro**

`componentes/RedeDeNos.test.tsx`:
```tsx
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RedeDeNos } from './RedeDeNos'

describe('RedeDeNos', () => {
  it('renderiza o svg de fundo decorativo', () => {
    render(<RedeDeNos />)
    const svg = screen.getByTestId('rede-de-nos')
    expect(svg).toBeInTheDocument()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('não quebra ao mover o mouse sobre o svg', () => {
    render(<RedeDeNos />)
    const svg = screen.getByTestId('rede-de-nos')
    fireEvent.mouseMove(svg, { clientX: 120, clientY: 60 })
    expect(svg).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- componentes/RedeDeNos.test.tsx`
Expected: FAIL com "Cannot find module './RedeDeNos'"

- [ ] **Step 3: Implementar `componentes/RedeDeNos.tsx`**

```tsx
'use client'

import { motion, useMotionValue, useReducedMotion } from 'framer-motion'
import type { MouseEvent } from 'react'

const NOS = [
  { id: 'no-1', cx: 80, cy: 100, cor: '#22d3ee' },
  { id: 'no-2', cx: 260, cy: 180, cor: '#8b5cf6' },
  { id: 'no-3', cx: 460, cy: 90, cor: '#22d3ee' },
  { id: 'no-4', cx: 340, cy: 340, cor: '#8b5cf6' },
  { id: 'no-5', cx: 600, cy: 260, cor: '#22d3ee' },
  { id: 'no-6', cx: 140, cy: 320, cor: '#22d3ee' },
]

const LINHAS = [
  { de: NOS[0], para: NOS[1] },
  { de: NOS[1], para: NOS[2] },
  { de: NOS[1], para: NOS[3] },
  { de: NOS[3], para: NOS[5] },
  { de: NOS[2], para: NOS[4] },
  { de: NOS[3], para: NOS[4] },
]

export function RedeDeNos() {
  const prefereReduzirMovimento = useReducedMotion()
  const deslocamentoX = useMotionValue(0)
  const deslocamentoY = useMotionValue(0)

  function aoMoverMouse(evento: MouseEvent<SVGSVGElement>) {
    if (prefereReduzirMovimento) return
    const retangulo = evento.currentTarget.getBoundingClientRect()
    deslocamentoX.set((evento.clientX - retangulo.left - retangulo.width / 2) / 50)
    deslocamentoY.set((evento.clientY - retangulo.top - retangulo.height / 2) / 50)
  }

  return (
    <svg
      data-testid="rede-de-nos"
      aria-hidden="true"
      onMouseMove={aoMoverMouse}
      className="absolute inset-0 h-full w-full"
      viewBox="0 0 700 420"
      preserveAspectRatio="xMidYMid slice"
    >
      <motion.g style={{ x: deslocamentoX, y: deslocamentoY }}>
        {LINHAS.map((linha) => (
          <line
            key={`${linha.de.id}-${linha.para.id}`}
            x1={linha.de.cx}
            y1={linha.de.cy}
            x2={linha.para.cx}
            y2={linha.para.cy}
            stroke="#4F46E5"
            strokeOpacity={0.4}
            strokeWidth={1}
          />
        ))}
        {NOS.map((no) => (
          <motion.circle
            key={no.id}
            cx={no.cx}
            cy={no.cy}
            r={4}
            fill={no.cor}
            animate={prefereReduzirMovimento ? undefined : { cy: [no.cy, no.cy - 8, no.cy] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </motion.g>
    </svg>
  )
}
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npm run test -- componentes/RedeDeNos.test.tsx`
Expected: `2 passed`

- [ ] **Step 5: Commit**

```bash
git add componentes/RedeDeNos.tsx componentes/RedeDeNos.test.tsx
git commit -m "feat: add RedeDeNos animated network background component"
```

---

### Task 5: Redesign do Hero (fundo escuro + marca + RedeDeNos)

**Files:**
- Modify: `componentes/Hero.tsx`
- Modify: `componentes/Hero.test.tsx`

**Interfaces:**
- Consumes: `RedeDeNos` (Task 4).

- [ ] **Step 1: Estender o teste primeiro com a asserção do selo de marca**

Substitua `componentes/Hero.test.tsx` por:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
  it('mostra o selo da marca', () => {
    render(<Hero />)
    expect(screen.getByText('Motta Systems')).toBeInTheDocument()
  })

  it('mostra o título principal', () => {
    render(<Hero />)
    expect(
      screen.getByRole('heading', { name: /seus sistemas não conversam entre si/i })
    ).toBeInTheDocument()
  })

  it('tem um link pro WhatsApp que abre em nova aba', () => {
    render(<Hero />)
    const link = screen.getByRole('link', { name: /falar no whatsapp/i })
    expect(link).toHaveAttribute('href', expect.stringContaining('wa.me/5551998160686'))
    expect(link).toHaveAttribute('target', '_blank')
  })
})
```

- [ ] **Step 2: Rodar e confirmar que a nova asserção falha**

Run: `npm run test -- componentes/Hero.test.tsx`
Expected: FAIL em "mostra o selo da marca" (texto "Motta Systems" ainda não existe no componente).

- [ ] **Step 3: Implementar o novo `componentes/Hero.tsx`**

```tsx
import { montarLinkWhatsapp } from '@/dados/contato'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { RedeDeNos } from './RedeDeNos'

export function Hero() {
  const linkWhatsapp = montarLinkWhatsapp('Oi! Vi seu portfólio e quero conversar sobre um projeto.')

  return (
    <section
      id="inicio"
      className="relative min-h-screen overflow-hidden bg-fundoEscuro flex flex-col justify-center px-6 md:px-16"
    >
      <RedeDeNos />
      <div className="relative z-10">
        <AnimacaoAoRolar>
          <p className="text-sm font-bold tracking-wide text-white mb-2">Motta Systems</p>
          <p className="text-destaque font-semibold uppercase tracking-wide mb-4">
            Automação, integração e IA aplicada ao seu negócio
          </p>
          <h1 className="font-titulo text-4xl md:text-6xl font-bold max-w-3xl mb-6 text-white">
            Seus sistemas não conversam entre si? Seu time perde horas em tarefa manual todo dia?
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mb-8">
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
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Rodar e confirmar que tudo passa**

Run: `npm run test -- componentes/Hero.test.tsx`
Expected: `3 passed`

- [ ] **Step 5: Commit**

```bash
git add componentes/Hero.tsx componentes/Hero.test.tsx
git commit -m "feat: redesign Hero with dark background, brand mark and RedeDeNos"
```

---

### Task 6: Redesign do Contato (fundo escuro + RedeDeNos + botão com glow)

**Files:**
- Modify: `componentes/Contato.tsx`

**Interfaces:**
- Consumes: `RedeDeNos` (Task 4).

- [ ] **Step 1: Implementar o novo `componentes/Contato.tsx`**

```tsx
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
      className="relative overflow-hidden bg-fundoEscuro px-6 md:px-16 py-24 text-white text-center"
    >
      <RedeDeNos />
      <div className="relative z-10">
        <AnimacaoAoRolar>
          <h2 className="font-titulo text-3xl font-bold mb-4">
            Tem um processo manual ou ideia de sistema pra construir?
          </h2>
          <p className="text-gray-300 mb-8">Vamos conversar.</p>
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
```

Não há mudança de texto/estrutura testável nova aqui — `componentes/Contato.test.tsx`
já existente (verifica o link do WhatsApp) continua válido sem alteração.

- [ ] **Step 2: Rodar a suíte completa e confirmar que nada quebrou**

Run: `npm run test`
Expected: todos os testes passam, incluindo `componentes/Contato.test.tsx`.

- [ ] **Step 3: Commit**

```bash
git add componentes/Contato.tsx
git commit -m "feat: redesign Contato with dark background and glowing CTA"
```

---

### Task 7: Redesign de Serviços (fundo escuro + RedeDeNos em baixa opacidade + glow no hover)

**Files:**
- Modify: `componentes/Servicos.tsx`

**Interfaces:**
- Consumes: `RedeDeNos` (Task 4).

- [ ] **Step 1: Implementar o novo `componentes/Servicos.tsx`**

```tsx
import { servicos } from '@/dados/servicos'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { RedeDeNos } from './RedeDeNos'

export function Servicos() {
  return (
    <section id="servicos" className="relative overflow-hidden bg-fundoEscuro px-6 md:px-16 py-24">
      <div className="absolute inset-0 opacity-30">
        <RedeDeNos />
      </div>
      <div className="relative z-10">
        <AnimacaoAoRolar>
          <h2 className="font-titulo text-3xl font-bold mb-12 text-center text-white">Serviços</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {servicos.map((servico) => (
              <div
                key={servico.id}
                className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-shadow hover:border-destaque/60 hover:shadow-[0_0_30px_rgba(79,70,229,0.5)]"
              >
                <h3 className="text-xl font-semibold mb-3 text-white">{servico.titulo}</h3>
                <p className="text-gray-300 mb-4">{servico.descricao}</p>
                <p className="text-destaque font-semibold">{servico.precoApartirDe}</p>
              </div>
            ))}
          </div>
        </AnimacaoAoRolar>
      </div>
    </section>
  )
}
```

Sem mudança de texto/estrutura testável nova — `componentes/Servicos.test.tsx`
já existente (verifica título e preço de cada serviço) continua válido.

- [ ] **Step 2: Rodar a suíte completa e confirmar que nada quebrou**

Run: `npm run test`
Expected: todos os testes passam, incluindo `componentes/Servicos.test.tsx`.

- [ ] **Step 3: Commit**

```bash
git add componentes/Servicos.tsx
git commit -m "feat: redesign Servicos with dark background and hover glow cards"
```

---

### Task 8: Componente `ContadorAnimado`

**Files:**
- Create: `componentes/ContadorAnimado.tsx`
- Test: `componentes/ContadorAnimado.test.tsx`

**Interfaces:**
- Produces: `ContadorAnimado({ de, para, sufixo }: { de: number; para: number; sufixo: string })`
  — usado pela Task 9 (Cases).

- [ ] **Step 1: Escrever o teste primeiro**

`componentes/ContadorAnimado.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ContadorAnimado } from './ContadorAnimado'

describe('ContadorAnimado', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('mostra o valor final imediatamente quando o usuário prefere menos movimento', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }))

    render(<ContadorAnimado de={3} para={2} sufixo="h" />)

    expect(screen.getByText('2h')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- componentes/ContadorAnimado.test.tsx`
Expected: FAIL com "Cannot find module './ContadorAnimado'"

- [ ] **Step 3: Implementar `componentes/ContadorAnimado.tsx`**

```tsx
'use client'

import { useEffect, useState } from 'react'
import { animate } from 'framer-motion'

interface ContadorAnimadoProps {
  de: number
  para: number
  sufixo: string
}

export function ContadorAnimado({ de, para, sufixo }: ContadorAnimadoProps) {
  const [valorAtual, setValorAtual] = useState(de)

  useEffect(() => {
    const prefereReduzirMovimento = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefereReduzirMovimento) {
      setValorAtual(para)
      return
    }

    const controles = animate(de, para, {
      duration: 1.2,
      ease: 'easeOut',
      onUpdate: (valor) => setValorAtual(Math.round(valor)),
    })

    return () => controles.stop()
  }, [de, para])

  return (
    <span>
      {valorAtual}
      {sufixo}
    </span>
  )
}
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npm run test -- componentes/ContadorAnimado.test.tsx`
Expected: `1 passed`

- [ ] **Step 5: Commit**

```bash
git add componentes/ContadorAnimado.tsx componentes/ContadorAnimado.test.tsx
git commit -m "feat: add ContadorAnimado animated counter component"
```

---

### Task 9: Métrica numérica no case de automação + redesign de Cases

**Files:**
- Modify: `dados/casos.ts`
- Modify: `dados/casos.test.ts`
- Modify: `componentes/Cases.tsx`
- Modify: `componentes/Cases.test.tsx`

**Interfaces:**
- Consumes: `ContadorAnimado` (Task 8).
- Produces: campo opcional `metrica?: { de: number; para: number; sufixo: string; rotulo: string }`
  no tipo `Caso`.

- [ ] **Step 1: Estender o teste de dados primeiro**

Adicione a `dados/casos.test.ts` (mantendo os testes existentes):

```ts
  it('o case de automação tem a métrica numérica real (3h para 2h)', () => {
    const casoDeAutomacao = casos.find((c) => c.id === 'reducao-tarefa-manual')
    expect(casoDeAutomacao?.metrica).toEqual({
      de: 3,
      para: 2,
      sufixo: 'h/dia',
      rotulo: 'tempo do processo',
    })
  })

  it('os outros 3 cases não têm métrica numérica (sem número inventado)', () => {
    const semMetrica = casos.filter((c) => c.id !== 'reducao-tarefa-manual')
    expect(semMetrica).toHaveLength(3)
    semMetrica.forEach((caso) => expect(caso.metrica).toBeUndefined())
  })
```

- [ ] **Step 2: Rodar e confirmar que a nova asserção falha**

Run: `npm run test -- dados/casos.test.ts`
Expected: FAIL em "o case de automação tem a métrica numérica real" (`metrica` ainda não existe).

- [ ] **Step 3: Implementar o campo `metrica` em `dados/casos.ts`**

Adicione a propriedade opcional na interface e o valor no primeiro case:

```ts
export interface Caso {
  id: string
  categoria: string
  titulo: string
  descricao: string
  resultado: string
  metrica?: {
    de: number
    para: number
    sufixo: string
    rotulo: string
  }
}
```

E no objeto `casos`, no case `reducao-tarefa-manual`, adicione a propriedade
`metrica` (mantendo `resultado` como está):

```ts
    resultado:
      'De ~3h de trabalho manual por dia para uma automação que roda sozinha em cerca de 2h — a pessoa responsável ficou livre pra atuar em outras atividades.',
    metrica: { de: 3, para: 2, sufixo: 'h/dia', rotulo: 'tempo do processo' },
```

Os outros 3 objetos de `casos` **não** recebem o campo `metrica`.

- [ ] **Step 4: Rodar e confirmar que os dados passam**

Run: `npm run test -- dados/casos.test.ts`
Expected: `5 passed`

- [ ] **Step 5: Estender o teste do componente**

Substitua `componentes/Cases.test.tsx` por:

```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { casos } from '@/dados/casos'
import { Cases } from './Cases'

describe('Cases', () => {
  it('renderiza título de cada case', () => {
    render(<Cases />)
    casos.forEach((caso) => {
      expect(screen.getByText(caso.titulo)).toBeInTheDocument()
    })
  })

  it('renderiza o resultado em texto pros cases sem métrica numérica', () => {
    render(<Cases />)
    casos
      .filter((caso) => !caso.metrica)
      .forEach((caso) => {
        expect(screen.getByText(caso.resultado)).toBeInTheDocument()
      })
  })

  it('renderiza o rótulo da métrica pro case com métrica numérica', () => {
    render(<Cases />)
    const casoComMetrica = casos.find((caso) => caso.metrica)
    expect(casoComMetrica).toBeDefined()
    expect(screen.getByText(casoComMetrica!.metrica!.rotulo)).toBeInTheDocument()
  })
})
```

- [ ] **Step 6: Rodar e confirmar que a nova asserção falha**

Run: `npm run test -- componentes/Cases.test.tsx`
Expected: FAIL em "renderiza o rótulo da métrica" (o componente ainda não usa `metrica`/`ContadorAnimado`).

- [ ] **Step 7: Implementar o novo `componentes/Cases.tsx`**

```tsx
import { casos } from '@/dados/casos'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { ContadorAnimado } from './ContadorAnimado'

export function Cases() {
  return (
    <section id="cases" className="bg-fundoEscuro px-6 md:px-16 py-24">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center text-white">Cases</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {casos.map((caso) => (
            <div
              key={caso.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
            >
              <p className="text-xs uppercase tracking-wide text-destaque font-semibold mb-2">
                {caso.categoria}
              </p>
              <h3 className="text-lg font-semibold mb-3 text-white">{caso.titulo}</h3>
              <p className="text-gray-300 text-sm mb-4">{caso.descricao}</p>
              {caso.metrica ? (
                <p className="text-2xl font-bold text-white">
                  <ContadorAnimado
                    de={caso.metrica.de}
                    para={caso.metrica.para}
                    sufixo={caso.metrica.sufixo}
                  />
                  <span className="block text-sm font-normal text-gray-400 mt-1">
                    {caso.metrica.rotulo}
                  </span>
                </p>
              ) : (
                <p className="text-sm font-medium text-white">{caso.resultado}</p>
              )}
            </div>
          ))}
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
```

- [ ] **Step 8: Rodar e confirmar que tudo passa**

Run: `npm run test`
Expected: todos os testes passam.

- [ ] **Step 9: Commit**

```bash
git add dados/casos.ts dados/casos.test.ts componentes/Cases.tsx componentes/Cases.test.tsx
git commit -m "feat: add real metric to automation case and animated counter to Cases"
```

---

### Task 10: Componente `LinhaDoProgresso`

**Files:**
- Create: `componentes/LinhaDoProgresso.tsx`
- Test: `componentes/LinhaDoProgresso.test.tsx`

**Interfaces:**
- Produces: `LinhaDoProgresso({ children }: { children: ReactNode })` — usado pela
  Task 11 (ComoFunciona).

- [ ] **Step 1: Escrever o teste primeiro**

`componentes/LinhaDoProgresso.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LinhaDoProgresso } from './LinhaDoProgresso'

describe('LinhaDoProgresso', () => {
  it('renderiza o conteúdo filho independente do progresso de rolagem', () => {
    render(
      <LinhaDoProgresso>
        <p>conteúdo das etapas</p>
      </LinhaDoProgresso>
    )
    expect(screen.getByText('conteúdo das etapas')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- componentes/LinhaDoProgresso.test.tsx`
Expected: FAIL com "Cannot find module './LinhaDoProgresso'"

- [ ] **Step 3: Implementar `componentes/LinhaDoProgresso.tsx`**

```tsx
'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import type { ReactNode } from 'react'

interface LinhaDoProgressoProps {
  children: ReactNode
}

export function LinhaDoProgresso({ children }: LinhaDoProgressoProps) {
  const referenciaSecao = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: referenciaSecao,
    offset: ['start end', 'end start'],
  })
  const comprimentoDaLinha = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <div ref={referenciaSecao} className="relative">
      <svg
        data-testid="linha-do-progresso"
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-8 hidden h-1 w-full md:block"
        viewBox="0 0 100 1"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="0.5" x2="100" y2="0.5" stroke="#e5e7eb" strokeWidth="1" />
        <motion.line
          x1="0"
          y1="0.5"
          x2="100"
          y2="0.5"
          stroke="#4F46E5"
          strokeWidth="1"
          style={{ pathLength: comprimentoDaLinha }}
        />
      </svg>
      {children}
    </div>
  )
}
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npm run test -- componentes/LinhaDoProgresso.test.tsx`
Expected: `1 passed`

- [ ] **Step 5: Commit**

```bash
git add componentes/LinhaDoProgresso.tsx componentes/LinhaDoProgresso.test.tsx
git commit -m "feat: add LinhaDoProgresso scroll-linked progress line component"
```

---

### Task 11: Aplicar `LinhaDoProgresso` em Como Funciona + verificação final

**Files:**
- Modify: `componentes/ComoFunciona.tsx`

**Interfaces:**
- Consumes: `LinhaDoProgresso` (Task 10).

- [ ] **Step 1: Implementar o novo `componentes/ComoFunciona.tsx`**

```tsx
import { etapasComoFunciona } from '@/dados/comoFunciona'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'
import { LinhaDoProgresso } from './LinhaDoProgresso'

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="px-6 md:px-16 py-24">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center">Como funciona</h2>
        <LinhaDoProgresso>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {etapasComoFunciona.map((etapa) => (
              <div key={etapa.numero}>
                <p className="text-destaque font-bold text-2xl mb-2">{etapa.numero}</p>
                <h3 className="font-semibold mb-2">{etapa.titulo}</h3>
                <p className="text-gray-600 text-sm">{etapa.descricao}</p>
              </div>
            ))}
          </div>
        </LinhaDoProgresso>
      </AnimacaoAoRolar>
    </section>
  )
}
```

Sem mudança de texto/estrutura testável nova — `componentes/ComoFunciona.test.tsx`
já existente (verifica título de cada etapa) continua válido, já que os filhos
continuam sendo renderizados normalmente dentro do wrapper.

- [ ] **Step 2: Rodar a suíte completa e o build**

Run: `npm run test`
Expected: todos os testes passam (agora com os arquivos novos das Tasks 4, 8 e 10 inclusos).

Run: `npm run build`
Expected: `Compiled successfully`

- [ ] **Step 3: Commit**

```bash
git add componentes/ComoFunciona.tsx
git commit -m "feat: add scroll-linked progress line to ComoFunciona"
```

---

## Self-Review

- **Cobertura do spec (seção 6):** marca Motta Systems → Task 2 (metadata) + Task 5
  (selo visual no Hero); paleta escura → Task 1; alternância escuro/claro por seção
  → Tasks 5–11 (Hero/Servicos/Cases/Contato escuros, ComoFunciona permanece claro
  com a linha de progresso); rede de nós → Task 4, reaplicada nas Tasks 5–7;
  contador animado → Tasks 8–9; linha de progresso animada → Tasks 10–11;
  `prefers-reduced-motion` → Tasks 3–4 e 8 (mock de teste + guarda nos dois
  componentes); regra de não inventar métrica pros outros 3 cases → Task 9,
  reforçada por teste dedicado.
- **Placeholders:** nenhum "TBD"/"implementar depois" — a simplificação sobre
  linhas conectando cards de Serviços está documentada como decisão consciente
  nas Global Constraints, não como lacuna.
- **Consistência de tipos:** `Caso` ganha o campo opcional `metrica` com os mesmos
  nomes de campo usados no componente (`de`, `para`, `sufixo`, `rotulo`);
  `ContadorAnimado` e `LinhaDoProgresso` usam os mesmos nomes de prop em todas as
  tasks que os consomem.
