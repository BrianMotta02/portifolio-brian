# Portfólio Brian

Site pessoal de página única — automação, integração de sistemas, agentes de
IA e desenvolvimento de sistemas sob medida.

## Rodando localmente

```bash
npm install
npm run dev
```

Acesse http://localhost:3000

## Testes

```bash
npm run test        # roda uma vez
npm run test:watch  # modo watch
```

## Build de produção

```bash
npm run build
npm run start
```

## Pendências conhecidas (fora do escopo deste plano)

- Nome da marca/empresa ainda não definido — hoje o site usa "Brian" no
  título da página (`app/layout.tsx`).
- Paleta de cor final pode ser refinada (hoje usa indigo `#4F46E5` como cor
  de destaque, em `tailwind.config.ts`).
- Repositório no GitHub ainda não foi criado — criar antes do primeiro push
  (`git remote add origin ...`).
- Deploy ainda não configurado — recomendado usar Vercel (grátis, integração
  nativa com Next.js).
- Riqueza visual prevista no spec original (mockups estilizados de tela/
  dashboard nos cases, ilustrações customizadas por serviço, blocos de
  "código digitando") ainda não implementada — a v1 atual é só texto/cards.
  Ver `docs/superpowers/specs/2026-07-17-portfolio-design.md`, seção 3.
