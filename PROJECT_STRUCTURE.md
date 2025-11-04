# 📁 Estrutura do Projeto DeepForge IDE

## Visão Geral

```
deepforge-ide/
├── .github/                    # GitHub workflows e templates
│   ├── workflows/             # CI/CD pipelines
│   ├── ISSUE_TEMPLATE/        # Templates de issues
│   └── PULL_REQUEST_TEMPLATE.md
│
├── docs/                      # Documentação
│   ├── api/                   # Documentação de API
│   ├── architecture/          # Diagramas e docs de arquitetura
│   ├── guides/                # Guias e tutoriais
│   │   ├── quick-start.md
│   │   ├── plugin-development.md
│   │   └── tutorials/
│   ├── assets/                # Imagens e recursos
│   └── ARCHITECTURE.md
│
├── src/                       # Código fonte
│   ├── main/                  # Electron Main Process
│   │   ├── index.ts          # Entry point
│   │   ├── windows/          # Gerenciamento de janelas
│   │   ├── ipc/              # Handlers IPC
│   │   ├── native/           # Integrações nativas
│   │   ├── security/         # Políticas de segurança
│   │   └── lifecycle/        # Eventos de ciclo de vida
│   │
│   ├── renderer/              # React UI
│   │   ├── index.tsx         # Entry point
│   │   ├── App.tsx           # Componente raiz
│   │   ├── components/       # Componentes React
│   │   │   ├── Editor/
│   │   │   ├── Terminal/
│   │   │   ├── Sidebar/
│   │   │   ├── Chat/
│   │   │   └── Common/
│   │   ├── pages/            # Páginas/Views
│   │   ├── hooks/            # Custom hooks
│   │   ├── stores/           # Zustand stores
│   │   ├── services/         # Serviços de comunicação
│   │   ├── utils/            # Utilitários
│   │   ├── types/            # Tipos TypeScript
│   │   └── styles/           # Estilos globais
│   │
│   ├── preload/               # Preload scripts
│   │   ├── index.ts          # Bridge seguro
│   │   └── api/              # APIs expostas
│   │
│   ├── backend/               # Backend Services (NestJS)
│   │   ├── main.ts           # Entry point
│   │   ├── app.module.ts     # Módulo raiz
│   │   ├── modules/          # Módulos de negócio
│   │   │   ├── ai/           # Módulo de IA
│   │   │   │   ├── agent/
│   │   │   │   ├── models/
│   │   │   │   ├── context/
│   │   │   │   └── memory/
│   │   │   ├── project/      # Gerenciamento de projetos
│   │   │   ├── git/          # Integração Git
│   │   │   ├── terminal/     # Terminal service
│   │   │   ├── file/         # Sistema de arquivos
│   │   │   └── plugin/       # Sistema de plugins
│   │   ├── common/           # Código compartilhado
│   │   ├── config/           # Configurações
│   │   └── core/             # Funcionalidades core
│   │
│   └── shared/                # Código compartilhado entre processos
│       ├── types/            # Tipos compartilhados
│       ├── constants/        # Constantes
│       └── utils/            # Utilitários compartilhados
│
├── tests/                     # Testes
│   ├── unit/                 # Testes unitários
│   ├── integration/          # Testes de integração
│   ├── e2e/                  # Testes end-to-end
│   └── fixtures/             # Dados de teste
│
├── scripts/                   # Scripts de automação
│   ├── setup-models.js       # Setup de modelos de IA
│   ├── config-ai.js          # Configuração de IA
│   ├── config-workspace.js   # Configuração de workspace
│   └── test-ai-connection.js # Teste de conexão com IA
│
├── resources/                 # Recursos da aplicação
│   ├── icons/                # Ícones da aplicação
│   │   ├── icon.icns        # macOS
│   │   ├── icon.ico         # Windows
│   │   └── icon.png         # Linux
│   └── images/               # Imagens
│
├── .github/                   # Configurações do GitHub
├── .vscode/                   # Configurações do VS Code
├── .husky/                    # Git hooks
│
├── .env.example              # Exemplo de variáveis de ambiente
├── .eslintrc.json            # Configuração ESLint
├── .gitignore                # Arquivos ignorados pelo Git
├── .prettierrc.json          # Configuração Prettier
├── CHANGELOG.md              # Histórico de mudanças
├── CONTRIBUTING.md           # Guia de contribuição
├── LICENSE                   # Licença MIT
├── package.json              # Dependências e scripts
├── README.md                 # Documentação principal
├── ROADMAP.md                # Roadmap do projeto
├── SETUP.md                  # Guia de instalação
├── tsconfig.json             # Configuração TypeScript
├── tsconfig.main.json        # Config TS para Main Process
├── tsconfig.preload.json     # Config TS para Preload
├── tsconfig.backend.json     # Config TS para Backend
├── vite.config.ts            # Configuração Vite
├── tailwind.config.js        # Configuração TailwindCSS
└── vitest.config.ts          # Configuração Vitest
```

## Descrição dos Diretórios

### `/src/main` - Electron Main Process

Processo principal do Electron. Gerencia janelas, integração com SO e comunicação IPC.

**Responsabilidades:**
- Criar e gerenciar janelas
- Integração com sistema operacional
- Roteamento de IPC
- Gerenciamento de lifecycle
- Segurança e permissões

### `/src/renderer` - React UI

Interface do usuário construída com React.

**Responsabilidades:**
- Renderização da UI
- Interação com usuário
- Gerenciamento de estado local
- Comunicação com Main Process

### `/src/preload` - Preload Scripts

Scripts de ponte segura entre Renderer e Main.

**Responsabilidades:**
- Expor APIs seguras para o Renderer
- Validação de chamadas IPC
- Context isolation

### `/src/backend` - Backend Services

Serviços de backend construídos com NestJS.

**Responsabilidades:**
- Lógica de negócio
- Orquestração de IA
- Gerenciamento de projetos
- Controle de versão
- Execução de comandos

### `/src/shared` - Código Compartilhado

Código compartilhado entre todos os processos.

**Conteúdo:**
- Tipos TypeScript
- Constantes
- Utilitários
- Interfaces

### `/tests` - Testes

Todos os testes da aplicação.

**Estrutura:**
- `unit/` - Testes unitários isolados
- `integration/` - Testes de integração entre módulos
- `e2e/` - Testes end-to-end com Playwright

### `/docs` - Documentação

Documentação completa do projeto.

**Conteúdo:**
- Guias de uso
- Documentação de API
- Tutoriais
- Diagramas de arquitetura

### `/scripts` - Scripts de Automação

Scripts para automação de tarefas.

**Exemplos:**
- Setup de modelos de IA
- Configuração inicial
- Build e deploy
- Testes de conectividade

### `/resources` - Recursos da Aplicação

Assets e recursos da aplicação.

**Conteúdo:**
- Ícones (multi-plataforma)
- Imagens
- Fontes
- Outros assets

## Convenções de Nomenclatura

### Arquivos

- **Componentes React**: `PascalCase.tsx` (ex: `EditorPanel.tsx`)
- **Hooks**: `use-kebab-case.ts` (ex: `use-editor.ts`)
- **Services**: `kebab-case.service.ts` (ex: `ai-agent.service.ts`)
- **Types**: `kebab-case.types.ts` (ex: `editor.types.ts`)
- **Utils**: `kebab-case.util.ts` (ex: `file-system.util.ts`)
- **Tests**: `*.spec.ts` ou `*.test.ts`

### Diretórios

- Sempre em `kebab-case`
- Plural para coleções (ex: `components/`, `services/`)
- Singular para módulos (ex: `editor/`, `terminal/`)

## Fluxo de Dados

```
User Input
    ↓
Renderer (React)
    ↓
Preload (Bridge)
    ↓
Main Process (IPC)
    ↓
Backend Services
    ↓
External Services (Ollama, ChromaDB, etc.)
```

## Pontos de Entrada

### Desenvolvimento

```bash
npm run dev
```

**Inicia:**
1. Vite dev server (Renderer) - `http://localhost:5173`
2. TypeScript compiler (Main) - watch mode
3. Electron app

### Produção

```bash
npm run build
npm start
```

**Build:**
1. Compila Renderer (Vite)
2. Compila Main (TypeScript)
3. Compila Preload (TypeScript)
4. Compila Backend (TypeScript)

## Configurações

### TypeScript

- `tsconfig.json` - Base
- `tsconfig.main.json` - Main Process
- `tsconfig.preload.json` - Preload
- `tsconfig.backend.json` - Backend

### Build

- `vite.config.ts` - Renderer build
- `electron-builder` config em `package.json`

### Linting & Formatting

- `.eslintrc.json` - ESLint
- `.prettierrc.json` - Prettier
- `.editorconfig` - Editor config

---

**Última atualização:** 2024-01-04  
**Versão:** 1.0.0
