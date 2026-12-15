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

No Supabase, aplique as [migrações do catálogo](supabase/migrations/) em ordem e importe os produtos originais. O `psql` usa a conexão de administrador configurada no ambiente. A importação pode ser executada novamente e preserva os produtos já gravados.

```bash
node supabase/seed-catalog.mts | psql -X -v ON_ERROR_STOP=1
```

Configure `SUPABASE_URL` e `SUPABASE_ANON_KEY` a partir de `.env.example`. Preencha `SUPABASE_PUBLIC_URL` se as imagens puderem ser servidas diretamente por um endereço público do Supabase. Na VPS, `npm run build` gera `dist/client` e `dist/server`. Use `npm start` para servir ambos.

O painel fica em `/admin`. Administradores e funcionários podem cadastrar, editar, excluir e restaurar produtos. A exclusão retira o produto do catálogo público e preserva o registro para restauração.

Cadastre o primeiro administrador pelo Supabase Auth e conceda o perfil `admin` ao UUID da conta em `locamais_private.members`. Esse administrador pode criar contas e gerenciar o acesso em `/admin/usuarios`. Configure `LOCAMAIS_SUPABASE_SERVICE_KEY` no ambiente do servidor Node.js para habilitar o cadastro de usuários pelo painel.
