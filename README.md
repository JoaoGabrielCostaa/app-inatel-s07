<p align="center">
  <img src=".github/iphone-mockup.png" alt="Mockup do App Inatel — Heading e Breadcrumb" width="100%" />
</p>

# App Inatel

Aplicação web moderna do **App Inatel**, construída em **Next.js 15 (App Router)**, **TypeScript** e **TailwindCSS v4**, com fluxo de **login/cadastro** mockado e a feature **Mercado de Trabalho** implementando integralmente a User Story / HTA de busca, filtro, candidatura e acompanhamento de vagas de estágio.

A versão original em HTML/JS/CSS está preservada em [`legacy/`](./legacy) como referência.

## Stack

- [Next.js 15](https://nextjs.org/) com App Router e React 19
- [TypeScript 5](https://www.typescriptlang.org/)
- [TailwindCSS v4](https://tailwindcss.com/) (via `@tailwindcss/postcss`)
- Persistência 100% em `localStorage` (sem backend)

## Como rodar

```bash
npm install
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

Outros scripts:

- `npm run build` — build de produção
- `npm run start` — roda o build de produção
- `npm run lint` — checa lints

## Credenciais de teste

A persistência é feita totalmente em `localStorage`. Os usuários iniciais ficam em [`src/data/usuarios-mock.ts`](src/data/usuarios-mock.ts):

| Matrícula  | Senha       | Aluno          | Curso                          |
| ---------- | ----------- | -------------- | ------------------------------ |
| `20231001` | `inatel123` | Raphael Souza  | Engenharia de Software         |
| `20221555` | `inatel123` | Mariana Lima   | Engenharia de Computação       |
| `20240321` | `inatel123` | Pedro Henrique | Engenharia de Telecomunicações |

Você também pode criar uma conta nova em **/cadastro**, que é salva no `localStorage` e fica disponível para login posterior.

## Funcionalidades

### Autenticação (HTA 1.1)

- Login com matrícula + senha (`/login`)
- Cadastro de novo aluno (`/cadastro`) com validação básica
- Sessão e usuários persistidos em `localStorage`
- Guarda de rotas em `(app)/layout.tsx` redireciona para `/login` quando não autenticado

### Dashboard

- Saudação personalizada com curso/período do aluno logado
- Lista de notificações (com sininho no header e painel lateral)
- Atalho rápido para o **Mercado de Trabalho** (recomendação da HTA)
- Aulas do dia migradas do Web Component original, com cor dinâmica do CR
- Carrossel de avisos do campus
- Reserva de armário (Padrão / Duplo) com sorteio de número

### Mercado de Trabalho (HTA 1.2 → 5.2)

- **Listagem com filtros** (`/mercado-trabalho`) por **Curso, Área, Modalidade e Empresa** — HTA 2.1 / 2.2
- **Detalhes da vaga** (`/mercado-trabalho/[id]`) com requisitos, tecnologias, competências, período mínimo, bolsa, horário, localização, prazo e benefícios — HTA 3.1 / 3.2
- **Candidatura em 3 passos** (`/mercado-trabalho/[id]/candidatar`):
  1. Upload do currículo em PDF (até 5MB) — HTA 4.1
  2. Revisão dos dados antes do envio — HTA 4.2
  3. Confirmação de sucesso + toast + nova notificação no app — HTA 4.3
- **Acompanhamento** (`/mercado-trabalho/minhas-candidaturas`) com badge de status (`Em análise`, `Entrevista`, `Aprovado`, `Rejeitado`) — HTA 5.1
- **Notificações automáticas**: 12 s após a candidatura o status muda para _Entrevista_ e em ~30 s para _Aprovado_ ou _Rejeitado_, gerando notificações no app (HTA 5.2)

### Temas

Três temas mantidos do original (Inatel, Limão, Dark) acessíveis pelo menu lateral. A escolha é persistida em `localStorage` e aplicada via `data-theme` + CSS variables consumidas pelo Tailwind.

## Estrutura

```text
src/
├─ app/
│  ├─ layout.tsx                 # providers (Theme, Auth, Candidaturas) + Toasts
│  ├─ page.tsx                   # redireciona para /dashboard ou /login
│  ├─ globals.css                # Tailwind + temas via CSS vars
│  ├─ (auth)/
│  │  ├─ layout.tsx              # layout público
│  │  ├─ login/page.tsx
│  │  └─ cadastro/page.tsx
│  └─ (app)/
│     ├─ layout.tsx              # guard de auth + Header
│     ├─ dashboard/page.tsx
│     └─ mercado-trabalho/
│        ├─ page.tsx
│        ├─ [id]/page.tsx
│        ├─ [id]/candidatar/page.tsx
│        └─ minhas-candidaturas/page.tsx
├─ components/
│  ├─ ui/        Button, Input, Select, Card, Badge, Toast, Icon
│  ├─ layout/    Header, SideMenu, ThemeSwitcher, NotificacoesPanel, InatelLogo
│  ├─ auth/      LoginForm, CadastroForm
│  ├─ dashboard/ GreetingCard, NotificationItem, AulasList, AulaCard, Carousel, ReservaArmario, AtalhoMercado
│  └─ mercado/   VagaFilters, VagaCard, VagaDetalhes, CandidaturaForm, StatusBadge, CandidaturaCard
├─ contexts/     AuthContext, ThemeContext, CandidaturasContext
├─ data/         usuarios-mock, vagas-mock, aulas-mock, notificacoes-mock
├─ types/        auth, vaga, candidatura, aula, notificacao
└─ lib/          storage.ts (helpers SSR-safe para localStorage)
```

## Cobertura da HTA

| HTA                                    | Implementação                                                   |
| -------------------------------------- | --------------------------------------------------------------- |
| 1.1 Login                              | `LoginForm` + `AuthContext`                                     |
| 1.2 Abrir Mercado de Trabalho          | Item de menu + atalho no dashboard                              |
| 2.1 Filtros                            | `VagaFilters` (Curso, Área, Modalidade, Empresa)                |
| 2.2 Lista                              | `VagaCard` (título, empresa, requisitos, prazo)                 |
| 2.3 Selecionar vaga                    | Rota `/mercado-trabalho/[id]`                                   |
| 3.1 Requisitos / período / tecnologias | `VagaDetalhes`                                                  |
| 3.2 Bolsa / horário / local / prazo    | `VagaDetalhes`                                                  |
| 4.1 Upload do currículo                | `CandidaturaForm` (passo 1)                                     |
| 4.2 Confirmar candidatura              | `CandidaturaForm` (passo 2)                                     |
| 4.3 Mensagem de sucesso + notificação  | `CandidaturaForm` (passo 3) + `Toast` + `NotificacoesPanel`     |
| 5.1 Visualizar status                  | `StatusBadge` em "Minhas candidaturas"                          |
| 5.2 Notificações automáticas           | `setTimeout` no `CandidaturasContext` simula evolução de status |

## Reset

Para zerar o estado mockado, abra o DevTools, vá em **Application → Local Storage** e remova as chaves prefixadas com `inatel:` (`inatel:user`, `inatel:usuarios`, `inatel:candidaturas`, `inatel:notificacoes`, `inatel:theme`).
