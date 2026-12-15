<img src="public/brand/locamais-logo.png" width="240" alt="LocaMais Equipamentos">

# LocaMais Equipamentos & Armazém

Site institucional, catálogo técnico de locação de maquinário e armazém de suprimentos com montador unificado de orçamento para WhatsApp em Recife e Região Metropolitana.

## Stack e Arquitetura

- **Framework:** [Astro](https://astro.build/) com TypeScript, páginas institucionais estáticas e renderização em Node.js para o catálogo e a administração.
- **Camadas (`src/`):**
  - `src/pages/` — Rotas estáticas (`/`, `/equipamentos`, `/equipamentos/[slug]`, `/armazem`, `/orcamento`, `/empresa`, `/contato`, páginas legais e `404`)
  - `src/components/` — Componentes modulares por domínio (`layout/`, `home/`, `catalogo/`, `orcamento/`, `ui/`)
  - `src/lib/` — Tipos, base comercial editável (`src/lib/data/company.ts`), catálogo de equipamentos e armazém, e gerador de romaneio WhatsApp
- **Identidade e Documentação:** `PRODUCT.md`, `DESIGN.md` e `public/brand/`

## Comandos

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

## Catálogo administrativo

No Supabase, aplique a [migração](supabase/migrations/202612140001_locamais_catalog.sql) e importe o catálogo original. O `psql` usa a conexão de administrador configurada no ambiente. A importação pode ser executada novamente e preserva os produtos já gravados.

```bash
node supabase/seed-catalog.mts | psql -X -v ON_ERROR_STOP=1
```

Configure `SUPABASE_URL` e `SUPABASE_ANON_KEY` a partir de `.env.example`. Preencha `SUPABASE_PUBLIC_URL` se as imagens puderem ser servidas diretamente por um endereço público do Supabase. Na VPS, `npm run build` gera `dist/client` e `dist/server`. Use `npm start` para servir ambos.

O painel fica em `/admin`. Cadastre as contas no Supabase Auth e autorize cada conta pelo seu UUID em `locamais_private.admins`. Quem está na lista pode cadastrar e editar produtos e enviar fotos. A área pública consulta o catálogo com permissões de leitura.
