# Portfólio Pessoal (Next.js) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir o site portfólio de página única (Next.js + Tailwind + Framer Motion) descrito em `docs/superpowers/specs/2026-07-17-portfolio-design.md`, com todas as seções, dados reais (anonimizados) e testes automatizados por componente.

**Architecture:** Next.js 14 (App Router) com uma única rota (`app/page.tsx`) que monta 7 componentes de seção, cada um alimentado por um módulo de dados próprio em `dados/`. Animações de entrada ao rolar via um wrapper reutilizável (`AnimacaoAoRolar`) usando Framer Motion `whileInView`. Sem backend — o único ponto de contato é um link `wa.me` gerado por uma função utilitária.

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS, Framer Motion, Vitest + Testing Library (jsdom).

## Global Constraints

- Variáveis, funções e nomes de arquivo de dados em português, camelCase (ex.: `exemploBrian`, `montarLinkWhatsapp`).
- Página única, sem rotas adicionais.
- Contato exclusivamente via WhatsApp, número `5551998160686`, sem formulário.
- Preços "a partir de": Automação/RPA R$ 1.199 · Integração de Sistemas R$ 3.500 · Agentes de IA R$ 4.500 · CRM/ERP sob Medida R$ 8.000.
- Cases anonimizados: nunca citar nome de empresa (Unimed, Grupo Koch) nem nomes internos de sistemas/objetos.
- Cor de destaque: `#4F46E5` (indigo), fundo predominantemente claro, sem modo escuro obrigatório na v1.
- Todo componente de seção usa o wrapper `AnimacaoAoRolar` para a transição de entrada ao rolar a página.

---

### Task 1: Scaffolding do projeto Next.js + Tailwind

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.mjs`
- Create: `next-env.d.ts`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`
- Create: `.gitignore`
- Create: `app/globals.css`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`

**Interfaces:**
- Produces: alias de import `@/*` apontando pra raiz do projeto (usado por todas as tasks seguintes pra importar `dados/...` e `componentes/...`).

- [ ] **Step 1: Criar `package.json`**

```json
{
  "name": "portifolio-brian",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "next": "^14.2.5",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "framer-motion": "^11.2.10"
  },
  "devDependencies": {
    "typescript": "^5.5.3",
    "@types/node": "^20.14.9",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "tailwindcss": "^3.4.4",
    "postcss": "^8.4.39",
    "autoprefixer": "^10.4.19",
    "eslint": "^8.57.0",
    "eslint-config-next": "^14.2.5",
    "vitest": "^2.0.2",
    "@vitejs/plugin-react": "^4.3.1",
    "jsdom": "^24.1.0",
    "@testing-library/react": "^16.0.0",
    "@testing-library/jest-dom": "^6.4.6"
  }
}
```

- [ ] **Step 2: Criar `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "es2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Criar `next.config.mjs`, `next-env.d.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `.gitignore`**

`next.config.mjs`:
```js
/** @type {import('next').NextConfig} */
const nextConfig = {}

export default nextConfig
```

`next-env.d.ts`:
```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
```

`tailwind.config.ts`:
```ts
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './componentes/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        destaque: '#4F46E5',
        destaqueEscuro: '#4338CA',
      },
      fontFamily: {
        sans: ['var(--fonte-corpo)'],
        titulo: ['var(--fonte-titulo)'],
      },
    },
  },
  plugins: [],
}

export default config
```

`postcss.config.mjs`:
```js
/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

export default config
```

`.gitignore`:
```
node_modules
.next
.env*.local
.DS_Store
```

- [ ] **Step 4: Criar `app/globals.css`, `app/layout.tsx` (versão mínima) e `app/page.tsx` (placeholder)**

`app/globals.css`:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #ffffff;
}
```

`app/layout.tsx`:
```tsx
import './globals.css'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
```

`app/page.tsx`:
```tsx
export default function Home() {
  return <main>Em construção</main>
}
```

- [ ] **Step 5: Instalar dependências e verificar build**

Run: `npm install`
Expected: instala sem erro.

Run: `npm run build`
Expected: `Compiled successfully` (build passa com a página placeholder).

- [ ] **Step 6: Commit**

```bash
git add package.json tsconfig.json next.config.mjs next-env.d.ts tailwind.config.ts postcss.config.mjs .gitignore app
git commit -m "chore: scaffold Next.js + Tailwind project"
```

---

### Task 2: Ambiente de testes (Vitest + Testing Library)

**Files:**
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `componentes/exemplo.test.tsx`

**Interfaces:**
- Produces: mock global de `IntersectionObserver` (necessário pra qualquer componente que use `whileInView` do Framer Motion nas tasks seguintes).

- [ ] **Step 1: Criar `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
    globals: true,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
})
```

- [ ] **Step 2: Criar `vitest.setup.ts` com mock de `IntersectionObserver`**

```ts
import '@testing-library/jest-dom/vitest'

class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

// @ts-expect-error - polyfill simplificado só pro ambiente de teste
globalThis.IntersectionObserver = IntersectionObserverMock
```

- [ ] **Step 3: Escrever teste trivial pra validar o pipeline**

`componentes/exemplo.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

function ComponenteExemplo() {
  return <p>funciona</p>
}

describe('ambiente de testes', () => {
  it('renderiza um componente React simples', () => {
    render(<ComponenteExemplo />)
    expect(screen.getByText('funciona')).toBeInTheDocument()
  })
})
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npm run test`
Expected: `1 passed`

- [ ] **Step 5: Remover o teste de exemplo e commitar a infraestrutura**

Delete `componentes/exemplo.test.tsx` (era só pra validar o pipeline).

```bash
git add vitest.config.ts vitest.setup.ts package.json
git commit -m "test: set up Vitest and Testing Library"
```

---

### Task 3: Layout definitivo (fontes e metadata)

**Files:**
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: nenhuma (usa `next/font/google` diretamente).
- Produces: variáveis CSS `--fonte-corpo` e `--fonte-titulo` consumidas por `tailwind.config.ts` (já configurado na Task 1).

- [ ] **Step 1: Atualizar `app/layout.tsx` com fontes e metadata**

```tsx
import type { Metadata } from 'next'
import { Inter, Sora } from 'next/font/google'
import './globals.css'

const fonteCorpo = Inter({ subsets: ['latin'], variable: '--fonte-corpo' })
const fonteTitulo = Sora({ subsets: ['latin'], variable: '--fonte-titulo' })

export const metadata: Metadata = {
  title: 'Brian — Automação, Integração de Sistemas e IA sob medida',
  description:
    'Desenvolvo automações, integrações entre sistemas e soluções com IA sob medida para pequenas, médias e grandes empresas.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${fonteCorpo.variable} ${fonteTitulo.variable} font-sans antialiased text-gray-900`}>
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 2: Verificar que o build ainda passa**

Run: `npm run build`
Expected: `Compiled successfully`

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx
git commit -m "feat: add fonts and metadata to root layout"
```

---

### Task 4: Dados de contato + link de WhatsApp

**Files:**
- Create: `dados/contato.ts`
- Test: `dados/contato.test.ts`

**Interfaces:**
- Produces: `numeroWhatsapp: string`, `montarLinkWhatsapp(mensagem: string): string` — usados pelas Tasks 6 (Hero) e 12 (Contato).

- [ ] **Step 1: Escrever o teste primeiro**

`dados/contato.test.ts`:
```ts
import { describe, expect, it } from 'vitest'
import { montarLinkWhatsapp, numeroWhatsapp } from './contato'

describe('montarLinkWhatsapp', () => {
  it('usa o número de WhatsApp correto', () => {
    expect(numeroWhatsapp).toBe('5551998160686')
  })

  it('monta a URL com a mensagem codificada', () => {
    const link = montarLinkWhatsapp('Olá, tudo bem?')
    expect(link).toBe('https://wa.me/5551998160686?text=Ol%C3%A1%2C%20tudo%20bem%3F')
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- dados/contato.test.ts`
Expected: FAIL com "Cannot find module './contato'"

- [ ] **Step 3: Implementar `dados/contato.ts`**

```ts
export const numeroWhatsapp = '5551998160686'

export function montarLinkWhatsapp(mensagem: string): string {
  const mensagemCodificada = encodeURIComponent(mensagem)
  return `https://wa.me/${numeroWhatsapp}?text=${mensagemCodificada}`
}
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npm run test -- dados/contato.test.ts`
Expected: `2 passed`

- [ ] **Step 5: Commit**

```bash
git add dados/contato.ts dados/contato.test.ts
git commit -m "feat: add WhatsApp contact link helper"
```

---

### Task 5: Wrapper de animação ao rolar

**Files:**
- Create: `componentes/AnimacaoAoRolar.tsx`
- Test: `componentes/AnimacaoAoRolar.test.tsx`

**Interfaces:**
- Produces: `AnimacaoAoRolar({ children }: { children: ReactNode })` — usado por todas as seções nas Tasks 6 a 12.

- [ ] **Step 1: Escrever o teste primeiro**

`componentes/AnimacaoAoRolar.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

describe('AnimacaoAoRolar', () => {
  it('renderiza o conteúdo filho', () => {
    render(
      <AnimacaoAoRolar>
        <p>conteúdo da seção</p>
      </AnimacaoAoRolar>
    )
    expect(screen.getByText('conteúdo da seção')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- componentes/AnimacaoAoRolar.test.tsx`
Expected: FAIL com "Cannot find module './AnimacaoAoRolar'"

- [ ] **Step 3: Implementar `componentes/AnimacaoAoRolar.tsx`**

```tsx
'use client'

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface AnimacaoAoRolarProps {
  children: ReactNode
}

export function AnimacaoAoRolar({ children }: AnimacaoAoRolarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npm run test -- componentes/AnimacaoAoRolar.test.tsx`
Expected: `1 passed`

- [ ] **Step 5: Commit**

```bash
git add componentes/AnimacaoAoRolar.tsx componentes/AnimacaoAoRolar.test.tsx
git commit -m "feat: add scroll-in animation wrapper"
```

---

### Task 6: Seção Hero

**Files:**
- Create: `componentes/Hero.tsx`
- Test: `componentes/Hero.test.tsx`

**Interfaces:**
- Consumes: `montarLinkWhatsapp` de `dados/contato.ts` (Task 4), `AnimacaoAoRolar` de `componentes/AnimacaoAoRolar.tsx` (Task 5).
- Produces: `Hero()` — usado por `app/page.tsx` (Task 13).

- [ ] **Step 1: Escrever o teste primeiro**

`componentes/Hero.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Hero } from './Hero'

describe('Hero', () => {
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

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- componentes/Hero.test.tsx`
Expected: FAIL com "Cannot find module './Hero'"

- [ ] **Step 3: Implementar `componentes/Hero.tsx`**

```tsx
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
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npm run test -- componentes/Hero.test.tsx`
Expected: `2 passed`

- [ ] **Step 5: Commit**

```bash
git add componentes/Hero.tsx componentes/Hero.test.tsx
git commit -m "feat: add Hero section"
```

---

### Task 7: Dados de público-alvo + seção "Pra quem é"

**Files:**
- Create: `dados/publicoAlvo.ts`
- Create: `componentes/PraQuemE.tsx`
- Test: `dados/publicoAlvo.test.ts`
- Test: `componentes/PraQuemE.test.tsx`

**Interfaces:**
- Produces: `paraQuemE: string[]`, `naoEParaQuemE: string[]` (dados) e `PraQuemE()` (componente) — usado por `app/page.tsx` (Task 13).

- [ ] **Step 1: Escrever o teste dos dados**

`dados/publicoAlvo.test.ts`:
```ts
import { describe, expect, it } from 'vitest'
import { naoEParaQuemE, paraQuemE } from './publicoAlvo'

describe('publicoAlvo', () => {
  it('tem pelo menos 3 itens em paraQuemE, todos não vazios', () => {
    expect(paraQuemE.length).toBeGreaterThanOrEqual(3)
    paraQuemE.forEach((item) => expect(item.trim().length).toBeGreaterThan(0))
  })

  it('tem pelo menos 2 itens em naoEParaQuemE, todos não vazios', () => {
    expect(naoEParaQuemE.length).toBeGreaterThanOrEqual(2)
    naoEParaQuemE.forEach((item) => expect(item.trim().length).toBeGreaterThan(0))
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- dados/publicoAlvo.test.ts`
Expected: FAIL com "Cannot find module './publicoAlvo'"

- [ ] **Step 3: Implementar `dados/publicoAlvo.ts`**

```ts
export const paraQuemE: string[] = [
  'Empresa que tem dado espalhado em ERP, planilha e sistema interno e perde tempo cruzando tudo manualmente',
  'Time que repete a mesma tarefa manual todos os dias e quer automatizar com RPA ou IA',
  'Negócio que precisa de um sistema interno específico (CRM, ERP, painel de controle) e não quer montar uma equipe de dev só pra isso',
  'Empresa de pequeno, médio ou grande porte que já sabe o processo que quer resolver',
]

export const naoEParaQuemE: string[] = [
  'Projeto que precisa de uma equipe de 5 ou mais desenvolvedores trabalhando em paralelo',
  'Contrato de alocação de tempo aberta, sem escopo definido',
]
```

- [ ] **Step 4: Rodar e confirmar que os dados passam**

Run: `npm run test -- dados/publicoAlvo.test.ts`
Expected: `2 passed`

- [ ] **Step 5: Escrever o teste do componente**

`componentes/PraQuemE.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { naoEParaQuemE, paraQuemE } from '@/dados/publicoAlvo'
import { PraQuemE } from './PraQuemE'

describe('PraQuemE', () => {
  it('renderiza todos os itens de paraQuemE e naoEParaQuemE', () => {
    render(<PraQuemE />)
    ;[...paraQuemE, ...naoEParaQuemE].forEach((item) => {
      expect(screen.getByText(item)).toBeInTheDocument()
    })
  })
})
```

- [ ] **Step 6: Implementar `componentes/PraQuemE.tsx`**

```tsx
import { naoEParaQuemE, paraQuemE } from '@/dados/publicoAlvo'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function PraQuemE() {
  return (
    <section id="pra-quem" className="px-6 md:px-16 py-24">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center">
          Pra quem é (e pra quem não é)
        </h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-destaque">
              Pode te servir se você é...
            </h3>
            <ul className="space-y-3">
              {paraQuemE.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-500">
              Provavelmente não é pra você se...
            </h3>
            <ul className="space-y-3">
              {naoEParaQuemE.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true">✗</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
```

- [ ] **Step 7: Rodar e confirmar que tudo passa**

Run: `npm run test`
Expected: todos os testes passam, incluindo os novos.

- [ ] **Step 8: Commit**

```bash
git add dados/publicoAlvo.ts dados/publicoAlvo.test.ts componentes/PraQuemE.tsx componentes/PraQuemE.test.tsx
git commit -m "feat: add target audience data and PraQuemE section"
```

---

### Task 8: Dados de serviços + seção Serviços

**Files:**
- Create: `dados/servicos.ts`
- Create: `componentes/Servicos.tsx`
- Test: `dados/servicos.test.ts`
- Test: `componentes/Servicos.test.tsx`

**Interfaces:**
- Produces: `interface Servico { id: string; titulo: string; descricao: string; precoApartirDe: string }`, `servicos: Servico[]` (dados, consumido também pela Task 9 pra validar consistência com `casos`) e `Servicos()` (componente) — usado por `app/page.tsx` (Task 13).

- [ ] **Step 1: Escrever o teste dos dados**

`dados/servicos.test.ts`:
```ts
import { describe, expect, it } from 'vitest'
import { servicos } from './servicos'

describe('servicos', () => {
  it('tem exatamente 4 serviços', () => {
    expect(servicos).toHaveLength(4)
  })

  it('cada serviço tem id único, título, descrição e preço não vazios', () => {
    const idsUnicos = new Set(servicos.map((s) => s.id))
    expect(idsUnicos.size).toBe(servicos.length)

    servicos.forEach((servico) => {
      expect(servico.titulo.trim().length).toBeGreaterThan(0)
      expect(servico.descricao.trim().length).toBeGreaterThan(0)
      expect(servico.precoApartirDe).toMatch(/^A partir de R\$/)
    })
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- dados/servicos.test.ts`
Expected: FAIL com "Cannot find module './servicos'"

- [ ] **Step 3: Implementar `dados/servicos.ts`**

```ts
export interface Servico {
  id: string
  titulo: string
  descricao: string
  precoApartirDe: string
}

export const servicos: Servico[] = [
  {
    id: 'automacao',
    titulo: 'Automação/RPA',
    descricao:
      'Substituo tarefas manuais e repetitivas — leitura de arquivos, digitação, conferência — por robôs que rodam sozinhos, liberando sua equipe pra outras atividades.',
    precoApartirDe: 'A partir de R$ 1.199',
  },
  {
    id: 'integracao',
    titulo: 'Integração de Sistemas',
    descricao:
      'Conecto ERP, CRM e sistemas internos que não conversam entre si, eliminando planilhas intermediárias e digitação duplicada.',
    precoApartirDe: 'A partir de R$ 3.500',
  },
  {
    id: 'agentes-ia',
    titulo: 'Agentes de IA',
    descricao:
      'Assistentes que leem documentos, extraem dados e tomam decisões simples usando IA aplicada diretamente ao seu processo de negócio.',
    precoApartirDe: 'A partir de R$ 4.500',
  },
  {
    id: 'crm-erp',
    titulo: 'CRM/ERP sob Medida',
    descricao:
      'Construo sistemas internos — CRM, ERP, dashboards de gestão — sob medida quando a ferramenta pronta não serve pro seu processo.',
    precoApartirDe: 'A partir de R$ 8.000',
  },
]
```

- [ ] **Step 4: Rodar e confirmar que os dados passam**

Run: `npm run test -- dados/servicos.test.ts`
Expected: `2 passed`

- [ ] **Step 5: Escrever o teste do componente**

`componentes/Servicos.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { servicos } from '@/dados/servicos'
import { Servicos } from './Servicos'

describe('Servicos', () => {
  it('renderiza título e preço de cada serviço', () => {
    render(<Servicos />)
    servicos.forEach((servico) => {
      expect(screen.getByText(servico.titulo)).toBeInTheDocument()
      expect(screen.getByText(servico.precoApartirDe)).toBeInTheDocument()
    })
  })
})
```

- [ ] **Step 6: Implementar `componentes/Servicos.tsx`**

```tsx
import { servicos } from '@/dados/servicos'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function Servicos() {
  return (
    <section id="servicos" className="px-6 md:px-16 py-24 bg-gray-50">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center">Serviços</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {servicos.map((servico) => (
            <div key={servico.id} className="bg-white rounded-2xl p-8 shadow-sm">
              <h3 className="text-xl font-semibold mb-3">{servico.titulo}</h3>
              <p className="text-gray-600 mb-4">{servico.descricao}</p>
              <p className="text-destaque font-semibold">{servico.precoApartirDe}</p>
            </div>
          ))}
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
```

- [ ] **Step 7: Rodar e confirmar que tudo passa**

Run: `npm run test`
Expected: todos os testes passam.

- [ ] **Step 8: Commit**

```bash
git add dados/servicos.ts dados/servicos.test.ts componentes/Servicos.tsx componentes/Servicos.test.tsx
git commit -m "feat: add services data and Servicos section"
```

---

### Task 9: Dados de "como funciona" + seção Como Funciona

**Files:**
- Create: `dados/comoFunciona.ts`
- Create: `componentes/ComoFunciona.tsx`
- Test: `dados/comoFunciona.test.ts`
- Test: `componentes/ComoFunciona.test.tsx`

**Interfaces:**
- Produces: `interface EtapaComoFunciona { numero: number; titulo: string; descricao: string }`, `etapasComoFunciona: EtapaComoFunciona[]` e `ComoFunciona()` — usado por `app/page.tsx` (Task 13).

- [ ] **Step 1: Escrever o teste dos dados**

`dados/comoFunciona.test.ts`:
```ts
import { describe, expect, it } from 'vitest'
import { etapasComoFunciona } from './comoFunciona'

describe('etapasComoFunciona', () => {
  it('tem exatamente 4 etapas numeradas de 1 a 4, em ordem', () => {
    expect(etapasComoFunciona).toHaveLength(4)
    etapasComoFunciona.forEach((etapa, indice) => {
      expect(etapa.numero).toBe(indice + 1)
      expect(etapa.titulo.trim().length).toBeGreaterThan(0)
      expect(etapa.descricao.trim().length).toBeGreaterThan(0)
    })
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- dados/comoFunciona.test.ts`
Expected: FAIL com "Cannot find module './comoFunciona'"

- [ ] **Step 3: Implementar `dados/comoFunciona.ts`**

```ts
export interface EtapaComoFunciona {
  numero: number
  titulo: string
  descricao: string
}

export const etapasComoFunciona: EtapaComoFunciona[] = [
  {
    numero: 1,
    titulo: 'Você me chama no WhatsApp',
    descricao: 'Conta o processo manual ou a ideia de sistema que precisa sair do papel.',
  },
  {
    numero: 2,
    titulo: 'Alinhamos o escopo',
    descricao: 'Definimos juntos o que será entregue, prazo estimado e valor do projeto.',
  },
  {
    numero: 3,
    titulo: 'Desenvolvo a solução',
    descricao: 'Você acompanha o progresso e tira dúvidas direto comigo, sem intermediários.',
  },
  {
    numero: 4,
    titulo: 'Entrego funcionando',
    descricao: 'Sistema ou automação no ar, com o suporte necessário pra ajustes iniciais.',
  },
]
```

- [ ] **Step 4: Rodar e confirmar que os dados passam**

Run: `npm run test -- dados/comoFunciona.test.ts`
Expected: `1 passed`

- [ ] **Step 5: Escrever o teste do componente**

`componentes/ComoFunciona.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { etapasComoFunciona } from '@/dados/comoFunciona'
import { ComoFunciona } from './ComoFunciona'

describe('ComoFunciona', () => {
  it('renderiza título de cada etapa', () => {
    render(<ComoFunciona />)
    etapasComoFunciona.forEach((etapa) => {
      expect(screen.getByText(etapa.titulo)).toBeInTheDocument()
    })
  })
})
```

- [ ] **Step 6: Implementar `componentes/ComoFunciona.tsx`**

```tsx
import { etapasComoFunciona } from '@/dados/comoFunciona'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="px-6 md:px-16 py-24">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center">Como funciona</h2>
        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {etapasComoFunciona.map((etapa) => (
            <div key={etapa.numero}>
              <p className="text-destaque font-bold text-2xl mb-2">{etapa.numero}</p>
              <h3 className="font-semibold mb-2">{etapa.titulo}</h3>
              <p className="text-gray-600 text-sm">{etapa.descricao}</p>
            </div>
          ))}
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
```

- [ ] **Step 7: Rodar e confirmar que tudo passa**

Run: `npm run test`
Expected: todos os testes passam.

- [ ] **Step 8: Commit**

```bash
git add dados/comoFunciona.ts dados/comoFunciona.test.ts componentes/ComoFunciona.tsx componentes/ComoFunciona.test.tsx
git commit -m "feat: add process steps data and ComoFunciona section"
```

---

### Task 10: Dados de cases (anonimizados) + seção Cases

**Files:**
- Create: `dados/casos.ts`
- Create: `componentes/Cases.tsx`
- Test: `dados/casos.test.ts`
- Test: `componentes/Cases.test.tsx`

**Interfaces:**
- Consumes: `servicos` de `dados/servicos.ts` (Task 8) — só no teste, pra validar que `caso.categoria` corresponde a um `servico.titulo` existente.
- Produces: `interface Caso { id: string; categoria: string; titulo: string; descricao: string; resultado: string }`, `casos: Caso[]` e `Cases()` — usado por `app/page.tsx` (Task 13).

- [ ] **Step 1: Escrever o teste dos dados**

`dados/casos.test.ts`:
```ts
import { describe, expect, it } from 'vitest'
import { servicos } from './servicos'
import { casos } from './casos'

describe('casos', () => {
  it('tem 4 cases, um por categoria de serviço', () => {
    expect(casos).toHaveLength(4)
  })

  it('cada case tem categoria correspondente a um serviço existente', () => {
    const titulosDeServicos = servicos.map((s) => s.titulo)
    casos.forEach((caso) => {
      expect(titulosDeServicos).toContain(caso.categoria)
    })
  })

  it('nenhum case cita nome de empresa (Unimed ou Grupo Koch)', () => {
    const textoCompleto = casos
      .map((c) => `${c.titulo} ${c.descricao} ${c.resultado}`)
      .join(' ')
      .toLowerCase()
    expect(textoCompleto).not.toMatch(/unimed|koch/)
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- dados/casos.test.ts`
Expected: FAIL com "Cannot find module './casos'"

- [ ] **Step 3: Implementar `dados/casos.ts`**

```ts
export interface Caso {
  id: string
  categoria: string
  titulo: string
  descricao: string
  resultado: string
}

export const casos: Caso[] = [
  {
    id: 'reducao-tarefa-manual',
    categoria: 'Automação/RPA',
    titulo: 'Automação de processo manual recorrente',
    descricao:
      'Uma tarefa que uma pessoa da equipe realizava manualmente todos os dias foi transformada em uma automação executada pelo sistema.',
    resultado:
      'De ~3h de trabalho manual por dia para uma automação que roda sozinha em cerca de 2h — a pessoa responsável ficou livre pra atuar em outras atividades.',
  },
  {
    id: 'extracao-nota-fiscal',
    categoria: 'Agentes de IA',
    titulo: 'Leitura automática de nota fiscal recebida por e-mail',
    descricao:
      'Notas fiscais chegavam por e-mail e eram lançadas manualmente no sistema. Uma automação com IA passou a ler o PDF, extrair os dados e integrar direto ao ERP.',
    resultado: 'Eliminação da digitação manual de notas fiscais recebidas por e-mail.',
  },
  {
    id: 'integracao-pedidos-erp',
    categoria: 'Integração de Sistemas',
    titulo: 'Integração entre sistema de pedidos e ERP',
    descricao:
      'Pedidos pendentes exigiam tratamento manual diário pela equipe operacional. Uma integração direta entre os sistemas passou a identificar e tratar esses casos automaticamente.',
    resultado: 'Eliminação da intervenção manual diária da equipe operacional nesse processo.',
  },
  {
    id: 'portal-automacoes',
    categoria: 'CRM/ERP sob Medida',
    titulo: 'Portal interno para centralizar automações',
    descricao:
      'A empresa tinha vários robôs e automações rodando sem um lugar central pra acompanhar status e execução. Foi construído um portal web interno com painel de controle desses processos.',
    resultado: 'Visibilidade centralizada de todas as automações e robôs em um único painel.',
  },
]
```

- [ ] **Step 4: Rodar e confirmar que os dados passam**

Run: `npm run test -- dados/casos.test.ts`
Expected: `3 passed`

- [ ] **Step 5: Escrever o teste do componente**

`componentes/Cases.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { casos } from '@/dados/casos'
import { Cases } from './Cases'

describe('Cases', () => {
  it('renderiza título e resultado de cada case', () => {
    render(<Cases />)
    casos.forEach((caso) => {
      expect(screen.getByText(caso.titulo)).toBeInTheDocument()
      expect(screen.getByText(caso.resultado)).toBeInTheDocument()
    })
  })
})
```

- [ ] **Step 6: Implementar `componentes/Cases.tsx`**

```tsx
import { casos } from '@/dados/casos'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function Cases() {
  return (
    <section id="cases" className="px-6 md:px-16 py-24 bg-gray-50">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-12 text-center">Cases</h2>
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {casos.map((caso) => (
            <div key={caso.id} className="bg-white rounded-2xl p-8 shadow-sm">
              <p className="text-xs uppercase tracking-wide text-destaque font-semibold mb-2">
                {caso.categoria}
              </p>
              <h3 className="text-lg font-semibold mb-3">{caso.titulo}</h3>
              <p className="text-gray-600 text-sm mb-4">{caso.descricao}</p>
              <p className="text-sm font-medium">{caso.resultado}</p>
            </div>
          ))}
        </div>
      </AnimacaoAoRolar>
    </section>
  )
}
```

- [ ] **Step 7: Rodar e confirmar que tudo passa**

Run: `npm run test`
Expected: todos os testes passam.

- [ ] **Step 8: Commit**

```bash
git add dados/casos.ts dados/casos.test.ts componentes/Cases.tsx componentes/Cases.test.tsx
git commit -m "feat: add anonymized case studies data and Cases section"
```

---

### Task 11: Seção Sobre Mim

**Files:**
- Create: `componentes/SobreMim.tsx`
- Test: `componentes/SobreMim.test.tsx`

**Interfaces:**
- Consumes: `AnimacaoAoRolar` (Task 5).
- Produces: `SobreMim()` — usado por `app/page.tsx` (Task 13).

- [ ] **Step 1: Escrever o teste primeiro**

`componentes/SobreMim.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SobreMim } from './SobreMim'

describe('SobreMim', () => {
  it('mostra o título da seção e a stack técnica', () => {
    render(<SobreMim />)
    expect(screen.getByRole('heading', { name: /sobre mim/i })).toBeInTheDocument()
    expect(screen.getByText(/node\.js, python, oracle\/sql/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- componentes/SobreMim.test.tsx`
Expected: FAIL com "Cannot find module './SobreMim'"

- [ ] **Step 3: Implementar `componentes/SobreMim.tsx`**

```tsx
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
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npm run test -- componentes/SobreMim.test.tsx`
Expected: `1 passed`

- [ ] **Step 5: Commit**

```bash
git add componentes/SobreMim.tsx componentes/SobreMim.test.tsx
git commit -m "feat: add SobreMim section"
```

---

### Task 12: Seção Contato

**Files:**
- Create: `componentes/Contato.tsx`
- Test: `componentes/Contato.test.tsx`

**Interfaces:**
- Consumes: `montarLinkWhatsapp` de `dados/contato.ts` (Task 4), `AnimacaoAoRolar` (Task 5).
- Produces: `Contato()` — usado por `app/page.tsx` (Task 13).

- [ ] **Step 1: Escrever o teste primeiro**

`componentes/Contato.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Contato } from './Contato'

describe('Contato', () => {
  it('tem um link pro WhatsApp com a mensagem esperada', () => {
    render(<Contato />)
    const link = screen.getByRole('link', { name: /falar no whatsapp/i })
    expect(link).toHaveAttribute('href', expect.stringContaining('wa.me/5551998160686'))
    expect(link).toHaveAttribute(
      'href',
      expect.stringContaining(encodeURIComponent('processo/ideia'))
    )
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- componentes/Contato.test.tsx`
Expected: FAIL com "Cannot find module './Contato'"

- [ ] **Step 3: Implementar `componentes/Contato.tsx`**

```tsx
import { montarLinkWhatsapp } from '@/dados/contato'
import { AnimacaoAoRolar } from './AnimacaoAoRolar'

export function Contato() {
  const linkWhatsapp = montarLinkWhatsapp(
    'Oi! Tenho um processo/ideia que quero automatizar ou transformar em sistema.'
  )

  return (
    <section id="contato" className="px-6 md:px-16 py-24 bg-gray-900 text-white text-center">
      <AnimacaoAoRolar>
        <h2 className="font-titulo text-3xl font-bold mb-4">
          Tem um processo manual ou ideia de sistema pra construir?
        </h2>
        <p className="text-gray-300 mb-8">Vamos conversar.</p>
        <a
          href={linkWhatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-destaque text-white font-semibold px-8 py-4 rounded-full hover:bg-destaqueEscuro transition-colors"
        >
          Falar no WhatsApp
        </a>
      </AnimacaoAoRolar>
    </section>
  )
}
```

- [ ] **Step 4: Rodar e confirmar que passa**

Run: `npm run test -- componentes/Contato.test.tsx`
Expected: `1 passed`

- [ ] **Step 5: Commit**

```bash
git add componentes/Contato.tsx componentes/Contato.test.tsx
git commit -m "feat: add Contato section"
```

---

### Task 13: Montagem final da página

**Files:**
- Modify: `app/page.tsx`
- Test: `app/page.test.tsx`

**Interfaces:**
- Consumes: `Hero`, `PraQuemE`, `Servicos`, `ComoFunciona`, `Cases`, `SobreMim`, `Contato` (Tasks 6–12).

- [ ] **Step 1: Escrever o teste de integração primeiro**

`app/page.test.tsx`:
```tsx
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Home from './page'

describe('Home', () => {
  it('renderiza todas as seções na página', () => {
    render(<Home />)
    expect(screen.getByRole('heading', { name: /seus sistemas não conversam entre si/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /pra quem é/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /serviços/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /como funciona/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /cases/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /sobre mim/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /processo manual ou ideia de sistema/i })).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Rodar e confirmar que falha**

Run: `npm run test -- app/page.test.tsx`
Expected: FAIL (a página placeholder não tem essas seções).

- [ ] **Step 3: Implementar `app/page.tsx` final**

```tsx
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
```

- [ ] **Step 4: Rodar todos os testes e o build**

Run: `npm run test`
Expected: todos os testes passam.

Run: `npm run build`
Expected: `Compiled successfully`

- [ ] **Step 5: Commit**

```bash
git add app/page.tsx app/page.test.tsx
git commit -m "feat: assemble full landing page from all sections"
```

---

### Task 14: README e notas finais

**Files:**
- Create: `README.md`

- [ ] **Step 1: Escrever o README com instruções de uso e pendências conhecidas**

```markdown
# Portfólio Brian

Site pessoal de página única — automação, integração de sistemas, agentes de
IA e desenvolvimento de sistemas sob medida.

## Rodando localmente

\`\`\`bash
npm install
npm run dev
\`\`\`

Acesse http://localhost:3000

## Testes

\`\`\`bash
npm run test        # roda uma vez
npm run test:watch  # modo watch
\`\`\`

## Build de produção

\`\`\`bash
npm run build
npm run start
\`\`\`

## Pendências conhecidas (fora do escopo deste plano)

- Nome da marca/empresa ainda não definido — hoje o site usa "Brian" no
  título da página (`app/layout.tsx`).
- Paleta de cor final pode ser refinada (hoje usa indigo `#4F46E5` como cor
  de destaque, em `tailwind.config.ts`).
- Repositório no GitHub ainda não foi criado — criar antes do primeiro push
  (`git remote add origin ...`).
- Deploy ainda não configurado — recomendado usar Vercel (grátis, integração
  nativa com Next.js).
```

- [ ] **Step 2: Commit**

```bash
git add README.md
git commit -m "docs: add project README"
```

---

## Self-Review

- **Cobertura do spec:** Seção 1 (posicionamento) → conteúdo do Hero/PraQuemE/SobreMim; Seção 2 (estrutura) → Tasks 6–13, uma por seção, na ordem definida; Seção 3 (visual/motion) → `AnimacaoAoRolar` + paleta em `tailwind.config.ts`; Seção 4 (stack) → Task 1/2; Seção 5 (em aberto) → registrada no README (Task 14) como pendência explícita, não como TODO no código.
- **Placeholders:** nenhum "TBD"/"implementar depois" no código — os itens em aberto do spec (nome da marca, paleta final) estão documentados como decisões de negócio pendentes no README, não como lacunas de implementação.
- **Consistência de tipos:** `Servico`, `EtapaComoFunciona` e `Caso` são usados com os mesmos nomes de campo em dados, componentes e testes: `id`/`titulo`/`descricao`/`precoApartirDe` (Servico), `numero`/`titulo`/`descricao` (EtapaComoFunciona), `id`/`categoria`/`titulo`/`descricao`/`resultado` (Caso).
