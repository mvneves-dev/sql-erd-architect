# SQL ERD Architect

> **Aplicação online:** [https://mvneves-dev.github.io/sql-erd-architect/](https://mvneves-dev.github.io/sql-erd-architect/)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white) ![Lucide](https://img.shields.io/badge/Lucide_React-0.468-F56565?logo=lucide)

**Modele visualmente bancos relacionais e transforme o diagrama em SQL pronto para revisão.** O SQL ERD Architect é um estúdio local-first para desenhar entidades, mapear chaves estrangeiras, validar convenções e gerar DDL para PostgreSQL, MySQL e SQLite.

## O problema e a solução

Projetar um schema costuma fragmentar decisões entre diagramas, anotações e scripts que rapidamente ficam fora de sincronia. Esta aplicação mantém o modelo, suas relações, validações e código gerado em um único fluxo visual. O workspace fica no navegador e pode ser exportado como JSON para backup ou compartilhamento.

## Arquitetura e decisões técnicas

- **Local-first:** autosave em `localStorage` com a chave `app:sql-erd-architect:state`, sincronizada entre abas por `StorageEvent`.
- **Canvas reativo:** entidades posicionadas livremente e conectores SVG calculados a partir das posições do modelo; escala e centralização são controladas pelo canvas.
- **DDL determinístico:** geradores puros recebem o schema e o dialeto e produzem SQL reproduzível, sem depender da camada visual.
- **Domínio separado:** tipos, persistência e importação, templates, linter e geradores vivem em `src/lib/`; a interface fica em `src/telas/` e componentes reutilizáveis em `src/components/`.
- **Assistente opcional:** chama endpoint compatível com OpenAI Chat Completions e valida a resposta antes de adicionar um diagrama. A chave pode ser guardada no navegador ou carregada de variáveis `VITE_*`.

```mermaid
flowchart LR
  UI[React editor e painéis] --> State[Workspace reativo]
  State --> Storage[(localStorage)]
  Storage <-->|StorageEvent| Tabs[Outras abas]
  State --> Domain[Tipos e modelo ER]
  Domain --> Lint[Schema Linter]
  Domain --> SQL[Gerador SQL multi-dialeto]
  Domain --> Mermaid[Gerador Mermaid]
  UI --> Import[Parser e validador JSON]
  UI -. opcional .-> AI[API compatível com OpenAI]
```

## Funcionalidades e fluxos

| Fluxo | Recursos |
|---|---|
| Modelagem | Criar, renomear, duplicar e remover tabelas; mover no canvas; definir cor e grupo; adicionar, remover e reordenar colunas. |
| Colunas | Tipos INT, BIGINT, UUID, VARCHAR, TEXT, BOOLEAN, DECIMAL, TIMESTAMP e JSONB; PK, NOT NULL, UNIQUE e DEFAULT. |
| Relacionamentos | Conectores SVG, cardinalidades 1:1, 1:N e N:M, coluna de origem/destino e ações CASCADE, SET NULL e RESTRICT. |
| Geração | DDL ao vivo para PostgreSQL, MySQL e SQLite; Mermaid `erDiagram`; copiar código e baixar `.sql`, `.mmd` ou `.json`. |
| Qualidade | Alertas para tabelas sem PK, nomes repetidos, tipos incompatíveis em FK e `SET NULL` em coluna `NOT NULL`. |
| Reuso | Templates E-commerce, SaaS Multi-tenant e Sistema de Agendamentos; importar e exportar schema JSON. |
| IA opcional | Gerar um novo diagrama por prompt com endpoint OpenAI-compatible e configuração de base URL e modelo. |

## Stack tecnológica

| Tecnologia | Papel | Justificativa |
|---|---|---|
| React 18 | Interface e estado reativo | Componentes e atualização previsível do editor. |
| TypeScript 5.6 estrito | Modelo do domínio e contratos | Reduz inconsistências entre entidades, relações e geradores. |
| Vite 6 | Desenvolvimento e build | Ciclo rápido e bundle estático simples. |
| Tailwind CSS 3.4 | Base de estilos utilitária | Disponível para evolução de componentes; estilos atuais usam CSS focado no produto. |
| Lucide React | Ícones da interface | Ícones vetoriais consistentes e leves. |
| Web APIs | Persistência, arquivos e SVG | Sem backend obrigatório para o fluxo principal. |

## Estrutura do projeto

```text
src/
├── components/       # Componentes reutilizáveis da interface
├── lib/
│   ├── generators.ts # SQL multi-dialeto e Mermaid
│   ├── lint.ts       # Regras de validação do schema
│   ├── storage.ts    # Autosave, restauração e parser de JSON
│   ├── templates.ts  # Modelos de demonstração
│   ├── types.ts      # Tipos e fábricas de domínio
│   └── useWorkspace.ts # Estado local-first e sincronização entre abas
├── telas/
│   └── App.tsx       # Workspace, canvas e painéis
├── main.tsx          # Inicialização React
└── style.css         # Tema escuro e layout responsivo
```

## Como executar localmente

```bash
git clone <URL_DO_REPOSITORIO>
cd sql-erd-architect
npm install
```

Copie `.env.example` para `.env.local` apenas se desejar pré-configurar uma API compatível com OpenAI. Também é possível salvar a configuração de IA pela interface.

```bash
npm run dev
npm run build
```

## Roadmap técnico

1. Persistência de viewport e atalhos de teclado configuráveis.
2. Exportação visual do diagrama para SVG e PNG.
3. Índices compostos e constraints avançadas no modelo e no DDL.
4. Histórico de alterações local com undo/redo.

## Autor

**Marcus V. Neves • NVX** — [github.com/mvneves-dev](https://github.com/mvneves-dev)
