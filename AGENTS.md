<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

## Visão Geral do Projeto

Clone do [TabNews](https://www.tabnews.com.br) construído com IA em Next.js. Atualmente exibe a página "Em Construção" consultando em tempo real a API pública do TabNews a cada acesso.

- **Domínio de Produção**: `https://codespace.dev.br` (hospedado na Vercel, projeto `clone-tabnews-ia`).
- **Stack**: Next.js `16.2.12` (App Router + Turbopack), React 19, TypeScript, CSS moderno com fonte `Inter` via `next/font/google`, ESLint (flat config) e Prettier.

## Estrutura de Arquivos

- `app/layout.tsx` — Root Layout (`pt-BR`), `Metadata` e fonte `Inter` via `next/font/google`.
- `app/page.tsx` — Server Component dinâmico (`force-dynamic`) exibindo a página "Em Construção", a quantidade de conteúdos publicados no TabNews via streaming com `<Suspense>` (lida da API pública `/api/v1/contents?page=1&per_page=1&strategy=new` via cabeçalho `x-pagination-total-rows`) e o link para o site oficial.
- `app/ConfettiBurst.tsx` — Client Component (`"use client"`) que carrega `react-confetti` sob demanda com `next/dynamic` (`ssr: false`), respeita `prefers-reduced-motion` e dispara confetes ao carregar a página.
- `app/globals.css` — Estilização global responsiva inspirada no visual limpo do TabNews.
- `app/icon.svg` — Ícone da aplicação (favicon) seguindo a convenção do Next.js App Router.
- `eslint.config.mjs` — Flat config oficial do Next.js 16 (`eslint-config-next/core-web-vitals`, `eslint-config-next/typescript` e `eslint-config-prettier/flat`).
- `.prettierrc` e `.prettierignore` — Configuração de formatação do Prettier.
- `.husky/pre-commit` — Hook de pré-commit do Husky v9 que executa `npx lint-staged` (ESLint + Prettier nos arquivos staged).
- `.github/workflows/lint.yml` — Workflow do GitHub Actions que executa `npm run lint`, `npm run format:check` e `npm test` em jobs paralelos nos pull requests.
- `vitest.config.mts` e `tests/home.test.ts` — Configuração do Vitest e testes de integração contra o servidor de produção (home `200` com "Em Construção" e rota inexistente `404`).

## Convenções e Restrições

1. **Simplicidade e Código Mínimo**: Evite dependências externas desnecessárias ou abstrações excessivas.
2. **Idioma**: Todo o conteúdo visível da interface deve permanecer em português (`pt-BR`).
3. **Qualidade de Código**: Após alterações, mantenha o código formatado (`npm run format:check`) e sem erros de lint (`npm run lint`).

## Comandos Úteis

- `npm run dev` — Inicia o servidor de desenvolvimento local.
- `npm run build` — Executa a verificação de tipos TypeScript e gera o build de produção com Turbopack.
- `npm run start` — Inicia o servidor de produção após o build.
- `npm run lint` — Executa o ESLint (Next.js Core Web Vitals + TypeScript).
- `npm run format` — Formata os arquivos do projeto com Prettier.
- `npm run format:check` — Verifica se todos os arquivos seguem a formatação do Prettier.
- `npm test` — Gera o build de produção, sobe o servidor, executa os testes do Vitest e desliga o servidor ao final.
