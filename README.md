<img src="public/brand/locamais-logo.png" width="240" alt="LocaMais Equipamentos">

# LocaMais Equipamentos & Armazém

Site institucional, catálogo técnico de locação de maquinário e armazém de suprimentos com montador unificado de orçamento para WhatsApp em Recife e Região Metropolitana.

## Stack e Arquitetura

- **Framework:** [Astro](https://astro.build/) (SSG estático + TypeScript strict + `astro:assets` para otimização WebP)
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
