# Plano: Web App Nutricionista Pessoal

## Contexto
App pessoal para acompanhamento nutricional. Registra medidas corporais (peso, BF%, massa muscular) ao longo do tempo e mantém uma dieta padrão que pode ser ajustada conforme a evolução das medidas. A planilha da dieta será adicionada depois — começamos pela estrutura e rastreamento de medidas.

## Stack Tecnológica
- **Framework**: Next.js 15 (App Router) + TypeScript
- **UI**: Tailwind CSS + shadcn/ui (componentes prontos, bonitos e acessíveis)
- **Gráficos**: Recharts (visualização da evolução corporal)
- **Database**: SQLite via better-sqlite3 (local, sem dependência externa)
- **ORM**: Drizzle ORM (type-safe, leve, funciona bem com SQLite)

## Design & UI (inspiração: Cronometer)
- **Tema**: Light mode — fundo claro (branco/creme), texto escuro
- **Layout**: Sidebar fixa à esquerda com navegação (Dashboard, Medidas, Dieta)
- **Dashboard**: Cards com métricas principais (Peso, BF%, MM) + gráfico de evolução
- **Cores**:
  - Primária: verde/teal (saúde, progresso)
  - Barras de progresso com código de cores (verde = no alvo, amarelo = atenção, vermelho = fora)
  - Fundo: `#FAFAF8` (off-white quente, como Cronometer)
- **Componentes**:
  - Cards arredondados com sombra sutil para métricas
  - Tabela com hover highlight para histórico
  - Gráficos de linha suaves (Recharts) para evolução temporal
  - Formulários limpos com labels claros
- **Tipografia**: Inter (default do shadcn/ui) — moderna e legível
- **Referência visual**: Dashboard do Cronometer (sidebar + conteúdo central + widgets)

## Estrutura do Banco (SQLite)

### Tabela `measurements`
| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | integer (PK, autoincrement) | ID único |
| date | text (ISO 8601) | Data da medição |
| weight_kg | real | Peso em kg |
| body_fat_pct | real | % de gordura corporal |
| muscle_mass_kg | real | Massa muscular em kg |
| notes | text | Observações opcionais |
| created_at | text (ISO 8601) | Timestamp de criação |

### Tabela `diet_plan` (Fase 2)
| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | integer (PK, autoincrement) | ID único |
| name | text | Nome do plano (ex: "Cutting Fase 1") |
| calories | integer | Calorias diárias alvo |
| protein_g | integer | Proteína em gramas |
| carbs_g | integer | Carboidratos em gramas |
| fat_g | integer | Gordura em gramas |
| is_active | integer (0/1) | Se é o plano atual |
| created_at | text (ISO 8601) | Timestamp de criação |

### Tabela `meals` (Fase 2)
| Coluna | Tipo | Descrição |
|--------|------|-----------|
| id | integer (PK, autoincrement) | ID único |
| diet_plan_id | integer (FK) | Referência ao plano |
| name | text | Nome da refeição (ex: "Café da manhã") |
| sort_order | integer | Ordem da refeição no dia |
| foods | text (JSON) | Lista de alimentos com quantidade e macros |
| created_at | text (ISO 8601) | Timestamp de criação |

## Páginas do App

### 1. Dashboard (`/`)
- Resumo: última medição, plano ativo, gráfico rápido de evolução
- Cards com peso atual, BF%, MM

### 2. Medidas (`/medidas`)
- Formulário para registrar nova medição
- Tabela com histórico de medições
- Gráficos de evolução (peso, BF%, MM ao longo do tempo)

### 3. Dieta (`/dieta`)
- Visualização do plano alimentar ativo
- Lista de refeições com alimentos e macros
- Resumo diário de macros (proteína, carb, gordura, calorias)
- Criar/editar planos alimentares

## Fases de Implementação

### Fase 1 — Setup e Medidas (começar aqui)
1. Inicializar projeto Next.js + TypeScript + Tailwind + shadcn/ui
2. Instalar e configurar Drizzle ORM + better-sqlite3
3. Definir schema da tabela `measurements` com Drizzle
4. Criar API Routes (`/api/measurements`) para CRUD
5. Criar layout base (sidebar/nav com as 3 páginas)
6. Página de medidas: formulário + listagem + gráfico de evolução
7. Dashboard com cards resumo

### Fase 2 — Dieta
8. Adicionar tabelas `diet_plan` e `meals` ao schema Drizzle
9. API Routes para CRUD de planos e refeições
10. Página de dieta: CRUD de planos e refeições
11. Visualização dos macros diários

### Fase 3 — Inteligência (ajuste automático)
12. Lógica de sugestão: baseado na evolução das medidas, sugerir ajustes nos macros
13. Alertas/notificações quando medidas indicam necessidade de mudança

## Arquivos Principais
```
nutricionista/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Layout raiz com nav
│   │   ├── page.tsx                # Dashboard
│   │   ├── medidas/
│   │   │   └── page.tsx            # Página de medidas
│   │   ├── dieta/
│   │   │   └── page.tsx            # Página de dieta
│   │   └── api/
│   │       └── measurements/
│   │           └── route.ts        # GET, POST, DELETE medições
│   ├── components/
│   │   ├── ui/                     # shadcn/ui components
│   │   ├── measurement-form.tsx
│   │   ├── measurement-table.tsx
│   │   ├── measurement-chart.tsx
│   │   ├── dashboard-cards.tsx
│   │   └── nav.tsx
│   └── lib/
│       ├── db.ts                   # Conexão SQLite + Drizzle
│       ├── schema.ts               # Schema das tabelas (Drizzle)
│       └── types.ts                # Tipos TypeScript
├── data/
│   └── nutricionista.db            # Arquivo SQLite (gitignored)
├── drizzle.config.ts               # Config do Drizzle
└── package.json
```

## Comandos para Setup Inicial
```bash
# 1. Criar projeto Next.js
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

# 2. Instalar dependências
npm install drizzle-orm better-sqlite3 recharts
npm install -D drizzle-kit @types/better-sqlite3

# 3. Adicionar shadcn/ui
npx shadcn@latest init
npx shadcn@latest add button card input label table

# 4. Rodar migrations
npx drizzle-kit push

# 5. Iniciar dev server
npm run dev
```

## Verificação
1. `npm run dev` — app roda sem erros
2. Registrar uma medição e ver ela aparecer na tabela e no gráfico
3. Dashboard mostra os dados da última medição
4. Testar no browser em diferentes tamanhos de tela
