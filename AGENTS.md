<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

## Visão Geral do Projeto

Página web interativa (mobile-first) em português com estética neon de **GTA VI (Vice City / Leonida)**, criada por **Tiago** para sua esposa **Carol** (com participação dos filhos **Antônio** e **Maria**), apresentando curiosidades do jogo e um pedido bem-humorado de "Alvará Oficial" para jogar nas próximas semanas.

- **Domínio de Produção**: `https://codespace.dev.br` (hospedado na Vercel, projeto `clone-tabnews-ia`).
- **Stack**: Next.js `16.2.12` (App Router + Turbopack), React 19, TypeScript, CSS moderno com variáveis de fontes via `next/font/google`.

## Estrutura de Arquivos

- `app/layout.tsx` — Root Layout (`pt-BR`), `Metadata`, `Viewport` e configuração das fontes (`Outfit`, `Bebas Neue` e `Permanent Marker`) via `next/font/google`.
- `app/page.tsx` — Server Component principal com HUD, pôster da família, cards da equipe VIP e curiosidades do GTA VI.
- `app/MissionBox.tsx` — Client Component (`"use client"`) isolando toda a interatividade (checklist de termos, botão "Negar Pedido" que desvia, confetes e modal "MISSION PASSED!" com compartilhamento via WhatsApp).
- `app/globals.css` — Estilização global responsiva no tema Vice City.
- `public/familia-gta.jpg` — Arte original da família (`1195x1600`).

## Convenções e Restrições

1. **Simplicidade e Código Mínimo**: Evite dependências externas desnecessárias, abstrações excessivas ou bibliotecas pesadas de UI/animação quando CSS e React puro resolverem de forma limpa.
2. **Qualidade Original da Imagem**: A imagem `/familia-gta.jpg` deve ser exibida em sua resolução original (`1195x1600`) sem perda de qualidade (`unoptimized` e `priority` no componente `next/image`).
3. **Idioma**: Todo o conteúdo visível da interface deve permanecer em português (`pt-BR`).

## Comandos Úteis

- `npm run dev` — Inicia o servidor de desenvolvimento local.
- `npm run build` — Executa a verificação de tipos TypeScript e gera o build de produção com Turbopack.
- `npm run start` — Inicia o servidor de produção após o build.
