<div align="center">
  <img src="public/brand/locamais-classica.svg" alt="LocaMais Equipamentos" width="210" />
  <h1>LocaMais Equipamentos &amp; Armazém</h1>
  <p>Locação de equipamentos, materiais de obra e orçamento pelo WhatsApp em Recife e Região Metropolitana.</p>
  <p>
    <a href="https://locamais.vercuno.com.br/">Acessar o site</a> ·
    <a href="https://locamais.vercuno.com.br/equipamentos/">Ver equipamentos</a> ·
    <a href="https://locamais.vercuno.com.br/armazem/">Explorar o armazém</a>
  </p>
  <p><strong>Astro</strong> · <strong>TypeScript</strong> · <strong>Node.js</strong> · <strong>Supabase</strong></p>
</div>

[![Página inicial da LocaMais com atalhos para equipamentos, orçamento e armazém](docs/assets/locamais-home.webp)](https://locamais.vercuno.com.br/)

## O que o site faz

A LocaMais reúne locação de máquinas e venda de insumos e EPIs em um catálogo. O visitante monta a lista no navegador, escolhe períodos de locação e informa se prefere entrega ou retirada. Ao enviar o pedido, o site abre o WhatsApp com a mensagem pronta para a equipe confirmar disponibilidade, valores e logística.

| Área | O que você encontra |
| --- | --- |
| [Equipamentos](https://locamais.vercuno.com.br/equipamentos/) | Busca por nome ou código, filtros por linha e alimentação e fichas com capacidade, aplicação e observações. |
| [Armazém](https://locamais.vercuno.com.br/armazem/) | Materiais, ferramentas e EPIs organizados por corredor, com busca e filtros por categoria. |
| [Simulador](https://locamais.vercuno.com.br/) | Sugestões de itens por etapa da obra e inclusão em lote no orçamento. |
| [Orçamento](https://locamais.vercuno.com.br/orcamento/) | Revisão de quantidades, períodos e dados da obra, com opção de copiar a lista ou abrir o WhatsApp. |
| [Contato](https://locamais.vercuno.com.br/contato/) | Canais comerciais, horário, endereço da unidade no Arruda e formulário que prepara a mensagem para o WhatsApp. |
| Administração | Login, edição de produtos e fotos, arquivamento e restauração, gestão de equipe e painel de análises para administradores. |

## Rodar localmente

Use Node.js 24. O catálogo de demonstração incluído no repositório permite explorar o site e montar um orçamento logo após instalar as dependências.

```bash
git clone https://github.com/RafaelADSdev/Locamais.git
cd Locamais
npm ci
npm run dev
```

Abra [localhost:4321](http://localhost:4321). A lista de orçamento é salva no navegador com `localStorage`. O painel administrativo exige um Supabase configurado e uma conta autorizada.

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Desenvolvimento com recarregamento automático. |
| `npm run typecheck` | Verificação de tipos dos arquivos Astro e TypeScript. |
| `npm run build` | Gera os arquivos públicos e o servidor de produção. |
| `npm run preview` | Prévia local do build pelo Astro. |
| `npm start` | Executa o servidor Node.js gerado pelo build. |

## Configurar o catálogo e o painel

1. Aplique os arquivos de [`supabase/migrations/`](supabase/migrations/) em ordem de nome em um projeto Supabase.
2. Copie [`.env.example`](.env.example) para `.env` e preencha as variáveis da tabela abaixo. No ambiente de produção, injete as variáveis no processo Node.js.
3. Para carregar os produtos iniciais, configure a conexão administrativa do `psql` e execute o comando abaixo. A importação preserva registros com IDs já existentes.

```bash
node supabase/seed-catalog.mts | psql -X -v ON_ERROR_STOP=1
```

4. Crie a primeira conta pelo Supabase Auth. Pelo SQL Editor, associe o UUID dessa conta a um membro ativo com papel `admin` em `locamais_private.members`. Depois, acesse `/admin/login`. A gestão de equipe fica em `/admin/usuarios`.

| Variável | Uso |
| --- | --- |
| `SUPABASE_URL` | URL da API Supabase acessível pelo servidor. |
| `SUPABASE_ANON_KEY` | Chave anônima usada para consultas públicas e sessões autenticadas sujeitas às políticas de acesso. |
| `SUPABASE_PUBLIC_URL` | URL pública opcional para servir as imagens pelo Storage. Sem ela, o servidor entrega as fotos em `/media/produtos/`. |
| `LOCAMAIS_SUPABASE_SERVICE_KEY` | Chave privilegiada para provisionar contas pelo painel. Configure só no servidor e mantenha fora do Git. |

Com Supabase configurado, a vitrine consulta os produtos ativos do banco. O painel mantém os registros arquivados disponíveis para restauração. As imagens cadastradas ficam no bucket `locamais-products`.

## Arquitetura

O Astro pré-renderiza páginas como empresa, contato, orçamento e documentos legais. A home, as vitrines e o painel são renderizados sob demanda pelo adaptador Node.js. O Supabase fornece Postgres, Auth e Storage, com políticas de acesso aplicadas no banco.

```text
src/
├── pages/          Rotas públicas, painel e endpoints
├── components/     Interface, catálogo, filtros e orçamento
├── layouts/        Estrutura compartilhada das páginas
├── styles/         Identidade visual e estilos do painel
└── lib/            Dados comerciais, catálogo, orçamento e métricas
public/             Marca, fontes locais, ícones e imagem de compartilhamento
supabase/           Migrações e gerador de SQL para a carga inicial
```

- **Dados comerciais e áreas de entrega** em [`src/lib/data/company.ts`](src/lib/data/company.ts).
- **Catálogo inicial** em [`equipment.ts`](src/lib/data/equipment.ts) e [`warehouse.ts`](src/lib/data/warehouse.ts).
- **Orçamento e mensagem do WhatsApp** em [`src/lib/orcamento/`](src/lib/orcamento/).
- **Identidade do site** em [`public/brand/`](public/brand/) e [`global.css`](src/styles/global.css).

## Métricas e privacidade

O painel em `/admin/analises` apresenta acessos por página, interações com produtos e mapas agregados de cliques. O coletor respeita Global Privacy Control e Do Not Track. A [Política de Privacidade](https://locamais.vercuno.com.br/politica-de-privacidade/) explica a coleta e o armazenamento local do orçamento.

## Executar em produção

```bash
npm ci
npm run typecheck
npm run build
npm start
```

Mantenha `dist/client` e `dist/server` no mesmo artefato. O processo inicia em `dist/server/entry.mjs`. Configure `HOST` e `PORT` no ambiente do Node.js conforme o proxy reverso.
