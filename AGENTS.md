<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

## Visão Geral do Projeto

Clone do [TabNews](https://www.tabnews.com.br) construído com IA em Next.js. Atualmente exibe a página "Em Construção" consultando em tempo real a API pública do TabNews a cada acesso.

- **Domínio de Produção**: `https://codespace.dev.br` (hospedado na Vercel, projeto `clone-tabnews-ia`).
- **Stack**: Next.js `16.2.12` (App Router + Turbopack), React 19, TypeScript, CSS moderno com fonte `Inter` via `next/font/google`.

## Estrutura de Arquivos

- `app/layout.tsx` — Root Layout (`pt-BR`), `Metadata` e fonte `Inter` via `next/font/google`.
- `app/page.tsx` — Server Component dinâmico (`force-dynamic`) exibindo a página "Em Construção", a quantidade de conteúdos publicados no TabNews (lida da API pública `/api/v1/contents?page=1&per_page=1&strategy=new` via cabeçalho `x-pagination-total-rows`) e o link para o site oficial.
- `app/ConfettiBurst.tsx` — Client Component (`"use client"`) que dispara a animação de confetes ao carregar a página usando `react-confetti`.
- `app/globals.css` — Estilização global responsiva inspirada no visual limpo do TabNews.

## Convenções e Restrições

1. **Simplicidade e Código Mínimo**: Evite dependências externas desnecessárias ou abstrações excessivas.
2. **Idioma**: Todo o conteúdo visível da interface deve permanecer em português (`pt-BR`).

## Comandos Úteis

- `npm run dev` — Inicia o servidor de desenvolvimento local.
- `npm run build` — Executa a verificação de tipos TypeScript e gera o build de produção com Turbopack.
- `npm run start` — Inicia o servidor de produção após o build.
