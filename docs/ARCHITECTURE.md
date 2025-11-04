# 🏗️ Arquitetura do DeepForge IDE

## Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura de Alto Nível](#arquitetura-de-alto-nível)
3. [Camadas da Aplicação](#camadas-da-aplicação)
4. [Componentes Principais](#componentes-principais)
5. [Fluxo de Dados](#fluxo-de-dados)
6. [Segurança](#segurança)
7. [Escalabilidade](#escalabilidade)
8. [Decisões Arquiteturais](#decisões-arquiteturais)

---

## Visão Geral

DeepForge IDE é construído como uma aplicação desktop multiplataforma usando **Electron**, com uma arquitetura modular que separa claramente as responsabilidades entre interface, lógica de negócio e infraestrutura de IA.

### Princípios Arquiteturais

- **Separação de Responsabilidades**: Cada camada tem um propósito específico
- **Modularidade**: Componentes independentes e reutilizáveis
- **Segurança por Design**: Context isolation e IPC controlado
- **Offline-First**: Funciona completamente sem conexão
- **Extensibilidade**: Sistema de plugins com sandbox
- **Performance**: Processamento assíncrono e workers

---

## Arquitetura de Alto Nível

```
┌─────────────────────────────────────────────────────────────────┐
│                         ELECTRON APP                             │
│                                                                   │
│  ┌────────────────┐         ┌──────────────────────────────┐   │
│  │   RENDERER     │         │      MAIN PROCESS            │   │
│  │   PROCESS      │◄───IPC──┤                              │   │
│  │                │         │  ┌────────────────────────┐  │   │
│  │  ┌──────────┐  │         │  │   Window Manager       │  │   │
│  │  │   React  │  │         │  └────────────────────────┘  │   │
│  │  │    UI    │  │         │  ┌────────────────────────┐  │   │
│  │  └──────────┘  │         │  │   IPC Handler          │  │   │
│  │  ┌──────────┐  │         │  └────────────────────────┘  │   │
│  │  │  Monaco  │  │         │  ┌────────────────────────┐  │   │
│  │  │  Editor  │  │         │  │   Native Integration   │  │   │
│  │  └──────────┘  │         │  └────────────────────────┘  │   │
│  └────────────────┘         └──────────────────────────────┘   │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    PRELOAD SCRIPT                           │ │
│  │              (Secure Bridge - Context Isolated)             │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                │
                                │ HTTP/WebSocket
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    BACKEND SERVICES (NestJS)                     │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  AI Agent    │  │   Project    │  │   Terminal   │          │
│  │  Service     │  │   Service    │  │   Service    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  Git         │  │   File       │  │   Plugin     │          │
│  │  Service     │  │   Service    │  │   Manager    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                   │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │              AI Orchestration Layer                         │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │ │
│  │  │  LangChain   │  │  Model       │  │  Context     │     │ │
│  │  │  Executor    │  │  Router      │  │  Manager     │     │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘     │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                   AI INFRASTRUCTURE                              │
│                                                                   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Ollama     │  │    vLLM      │  │  ChromaDB    │          │
│  │  (Local LLM) │  │ (Local LLM)  │  │ (Vectors)    │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                   │
│  ┌──────────────────────────────────────────────────────┐       │
│  │              Local Models                             │       │
│  │  • Llama 3 (8B/70B)    • Mistral (7B)                │       │
│  │  • StarCoder (15B)     • DeepSeek-Coder (6.7B/33B)   │       │
│  │  • CodeGemma (7B)      • Embeddings (all-MiniLM)     │       │
│  └──────────────────────────────────────────────────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

---

## Camadas da Aplicação

### 1. **Camada de Apresentação (Renderer Process)**

**Responsabilidades:**
- Renderização da interface do usuário
- Interação com o usuário
- Gerenciamento de estado local
- Comunicação com Main Process via IPC

**Tecnologias:**
- React 18 + TypeScript
- TailwindCSS para estilização
- Monaco Editor para edição de código
- Zustand para gerenciamento de estado
- React Query para cache e sincronização

**Estrutura:**
```
src/renderer/
├── components/          # Componentes React reutilizáveis
│   ├── Editor/         # Editor de código
│   ├── Terminal/       # Terminal integrado
│   ├── Sidebar/        # Barra lateral
│   ├── Chat/           # Chat com IA
│   └── Common/         # Componentes comuns
├── pages/              # Páginas/Views principais
├── hooks/              # Custom React hooks
├── stores/             # Zustand stores
├── services/           # Serviços de comunicação
├── utils/              # Utilitários
└── types/              # Tipos TypeScript
```

### 2. **Camada de Aplicação (Main Process)**

**Responsabilidades:**
- Gerenciamento de janelas
- Integração com sistema operacional
- Roteamento de IPC
- Gerenciamento de lifecycle
- Segurança e permissões

**Tecnologias:**
- Electron Main Process
- Node.js APIs nativas
- TypeScript

**Estrutura:**
```
src/main/
├── windows/            # Gerenciamento de janelas
├── ipc/                # Handlers IPC
├── native/             # Integrações nativas
├── security/           # Políticas de segurança
├── lifecycle/          # Eventos de ciclo de vida
└── config/             # Configurações da aplicação
```

### 3. **Camada de Negócio (Backend Services)**

**Responsabilidades:**
- Lógica de negócio
- Orquestração de IA
- Gerenciamento de projetos
- Controle de versão
- Execução de comandos

**Tecnologias:**
- NestJS (framework backend)
- LangChain (orquestração de IA)
- TypeScript
- Node.js Workers

**Estrutura:**
```
src/backend/
├── modules/
│   ├── ai/             # Módulo de IA
│   │   ├── agent/      # Agente inteligente
│   │   ├── models/     # Gerenciamento de modelos
│   │   ├── context/    # Gerenciamento de contexto
│   │   └── memory/     # Memória de longo prazo
│   ├── project/        # Gerenciamento de projetos
│   ├── git/            # Integração Git
│   ├── terminal/       # Terminal service
│   ├── file/           # Sistema de arquivos
│   └── plugin/         # Sistema de plugins
├── common/             # Código compartilhado
├── config/             # Configurações
└── core/               # Funcionalidades core
```

### 4. **Camada de Infraestrutura (AI & Data)**

**Responsabilidades:**
- Inferência de modelos
- Armazenamento de vetores
- Embeddings
- Cache de modelos

**Tecnologias:**
- Ollama / vLLM
- ChromaDB
- SQLite
- File System

---

## Componentes Principais

### 1. **AI Agent Service**

Orquestra a inteligência artificial e gerencia interações com modelos.

```typescript
interface AIAgentService {
  // Gerar código
  generateCode(prompt: string, context: CodeContext): Promise<CodeGeneration>;
  
  // Explicar código
  explainCode(code: string, language: string): Promise<Explanation>;
  
  // Refatorar código
  refactorCode(code: string, instructions: string): Promise<Refactoring>;
  
  // Executar comando
  executeCommand(command: string, context: ProjectContext): Promise<CommandResult>;
  
  // Chat contextual
  chat(message: string, conversationId: string): Promise<ChatResponse>;
}
```

**Características:**
- Roteamento dinâmico de modelos baseado na tarefa
- Memória de conversação persistente
- Contexto do projeto indexado
- Execução controlada de comandos

### 2. **Model Router**

Seleciona o modelo mais adequado para cada tarefa.

```typescript
interface ModelRouter {
  route(task: AITask): ModelSelection;
}

// Estratégia de roteamento
const routingStrategy = {
  'code-generation': 'starcoder',      // StarCoder para gerar código
  'code-explanation': 'llama3',        // Llama 3 para explicações
  'code-refactoring': 'deepseek-coder', // DeepSeek para refatoração
  'chat': 'mistral',                   // Mistral para chat geral
  'documentation': 'llama3',           // Llama 3 para documentação
};
```

### 3. **Context Manager**

Gerencia o contexto do projeto para o agente de IA.

```typescript
interface ContextManager {
  // Indexar projeto
  indexProject(projectPath: string): Promise<void>;
  
  // Buscar contexto relevante
  getRelevantContext(query: string, limit: number): Promise<ContextChunk[]>;
  
  // Atualizar contexto
  updateContext(files: string[]): Promise<void>;
  
  // Limpar cache
  clearCache(): Promise<void>;
}
```

**Características:**
- Indexação incremental de arquivos
- Busca semântica com embeddings
- Cache inteligente
- Git-aware (ignora arquivos não rastreados)

### 4. **Memory Service**

Gerencia memória de longo prazo do agente.

```typescript
interface MemoryService {
  // Armazenar memória
  store(memory: Memory): Promise<void>;
  
  // Recuperar memórias relevantes
  recall(query: string, limit: number): Promise<Memory[]>;
  
  // Atualizar memória
  update(id: string, memory: Partial<Memory>): Promise<void>;
  
  // Deletar memória
  delete(id: string): Promise<void>;
}
```

**Implementação:**
- ChromaDB para armazenamento de vetores
- Embeddings locais (all-MiniLM-L6-v2)
- Metadados estruturados
- Busca híbrida (semântica + keywords)

### 5. **Terminal Service**

Gerencia terminais integrados e execução de comandos.

```typescript
interface TerminalService {
  // Criar terminal
  create(config: TerminalConfig): Promise<Terminal>;
  
  // Executar comando
  execute(terminalId: string, command: string): Promise<CommandExecution>;
  
  // Enviar input
  sendInput(terminalId: string, input: string): Promise<void>;
  
  // Observar output
  onOutput(terminalId: string, callback: (data: string) => void): void;
  
  // Fechar terminal
  close(terminalId: string): Promise<void>;
}
```

### 6. **Plugin Manager**

Gerencia plugins de terceiros com sandbox de segurança.

```typescript
interface PluginManager {
  // Instalar plugin
  install(pluginUrl: string): Promise<Plugin>;
  
  // Ativar plugin
  activate(pluginId: string): Promise<void>;
  
  // Desativar plugin
  deactivate(pluginId: string): Promise<void>;
  
  // Listar plugins
  list(): Promise<Plugin[]>;
  
  // Remover plugin
  uninstall(pluginId: string): Promise<void>;
}
```

**Segurança:**
- Sandbox com VM2
- Permissões explícitas
- Validação de manifesto
- Assinatura de código (futuro)

---

## Fluxo de Dados

### 1. **Fluxo de Edição de Código**

```
User Input (Monaco)
    │
    ▼
Renderer State (Zustand)
    │
    ▼
IPC → Main Process
    │
    ▼
Backend File Service
    │
    ▼
File System
    │
    ▼
Git Service (auto-stage opcional)
```

### 2. **Fluxo de Chat com IA**

```
User Message (Chat UI)
    │
    ▼
Renderer → IPC → Main
    │
    ▼
Backend AI Agent Service
    │
    ├─→ Context Manager (busca contexto relevante)
    │
    ├─→ Memory Service (recupera memórias)
    │
    ▼
Model Router (seleciona modelo)
    │
    ▼
Ollama/vLLM (inferência)
    │
    ▼
Response Processing
    │
    ├─→ Memory Service (armazena nova memória)
    │
    ▼
IPC → Renderer
    │
    ▼
Chat UI (exibe resposta)
```

### 3. **Fluxo de Geração de Código**

```
User Request (Command/Shortcut)
    │
    ▼
Renderer → IPC → Main
    │
    ▼
AI Agent Service
    │
    ├─→ Context Manager (contexto do arquivo atual)
    │
    ├─→ Model Router (seleciona StarCoder/DeepSeek)
    │
    ▼
Code Generation
    │
    ├─→ Syntax Validation
    │
    ├─→ Style Check
    │
    ▼
IPC → Renderer
    │
    ▼
Monaco Editor (insere código)
    │
    ▼
User Review (aceitar/rejeitar)
```

### 4. **Fluxo de Execução de Comando**

```
AI Agent Decision
    │
    ▼
Command Validation
    │
    ├─→ Whitelist Check
    │
    ├─→ Danger Analysis
    │
    ▼
User Approval (se necessário)
    │
    ▼
Terminal Service
    │
    ▼
Command Execution
    │
    ├─→ Output Streaming
    │
    ├─→ Error Handling
    │
    ▼
Result to AI Agent
    │
    ▼
Next Action Decision
```

---

## Segurança

### 1. **Context Isolation**

```typescript
// main/index.ts
const mainWindow = new BrowserWindow({
  webPreferences: {
    contextIsolation: true,        // Isola contexto
    nodeIntegration: false,        // Desabilita Node no renderer
    sandbox: true,                 // Habilita sandbox
    preload: path.join(__dirname, 'preload.js')
  }
});
```

### 2. **IPC Seguro**

```typescript
// preload/index.ts
import { contextBridge, ipcRenderer } from 'electron';

// Expõe apenas APIs específicas
contextBridge.exposeInMainWorld('api', {
  // Métodos seguros e validados
  readFile: (path: string) => ipcRenderer.invoke('file:read', path),
  writeFile: (path: string, content: string) => 
    ipcRenderer.invoke('file:write', path, content),
  
  // Listeners seguros
  onFileChange: (callback: (path: string) => void) => {
    ipcRenderer.on('file:changed', (_, path) => callback(path));
  }
});
```

### 3. **Validação de Comandos**

```typescript
// backend/modules/terminal/command-validator.ts
class CommandValidator {
  private dangerousCommands = ['rm -rf', 'sudo', 'chmod', 'mkfs'];
  
  validate(command: string): ValidationResult {
    // Verifica comandos perigosos
    if (this.isDangerous(command)) {
      return { safe: false, reason: 'Dangerous command detected' };
    }
    
    // Verifica whitelist
    if (!this.isWhitelisted(command)) {
      return { safe: false, reason: 'Command not whitelisted' };
    }
    
    return { safe: true };
  }
}
```

### 4. **Plugin Sandbox**

```typescript
// backend/modules/plugin/sandbox.ts
import { VM } from 'vm2';

class PluginSandbox {
  private vm: VM;
  
  constructor(plugin: Plugin) {
    this.vm = new VM({
      timeout: 5000,
      sandbox: {
        // APIs limitadas
        console: this.createSafeConsole(),
        require: this.createSafeRequire(plugin.permissions),
      }
    });
  }
  
  execute(code: string) {
    return this.vm.run(code);
  }
}
```

---

## Escalabilidade

### 1. **Worker Threads para Tarefas Pesadas**

```typescript
// backend/workers/indexer.worker.ts
import { parentPort } from 'worker_threads';

parentPort?.on('message', async (data) => {
  const { projectPath } = data;
  
  // Indexação pesada em worker separado
  const index = await indexProject(projectPath);
  
  parentPort?.postMessage({ type: 'complete', index });
});
```

### 2. **Cache Inteligente**

```typescript
// backend/modules/ai/cache.service.ts
class CacheService {
  private cache = new LRUCache<string, any>({
    max: 1000,
    ttl: 1000 * 60 * 60, // 1 hora
  });
  
  async getOrCompute<T>(
    key: string,
    compute: () => Promise<T>
  ): Promise<T> {
    const cached = this.cache.get(key);
    if (cached) return cached;
    
    const result = await compute();
    this.cache.set(key, result);
    return result;
  }
}
```

### 3. **Streaming de Respostas**

```typescript
// backend/modules/ai/streaming.service.ts
async *streamCompletion(prompt: string): AsyncGenerator<string> {
  const response = await ollama.generate({
    model: 'llama3',
    prompt,
    stream: true,
  });
  
  for await (const chunk of response) {
    yield chunk.response;
  }
}
```

---

## Decisões Arquiteturais

### 1. **Por que Electron?**

**Prós:**
- Multiplataforma (Windows, macOS, Linux)
- Acesso a APIs nativas
- Ecossistema maduro
- Integração com Monaco Editor

**Contras:**
- Tamanho do bundle
- Consumo de memória

**Decisão:** Electron oferece o melhor equilíbrio entre funcionalidade e desenvolvimento rápido.

### 2. **Por que NestJS no Backend?**

**Prós:**
- Arquitetura modular
- Dependency injection
- TypeScript nativo
- Fácil testabilidade

**Contras:**
- Overhead para aplicações simples

**Decisão:** A complexidade do sistema justifica um framework robusto.

### 3. **Por que Ollama/vLLM?**

**Prós:**
- Execução local
- Suporte a múltiplos modelos
- API simples
- Otimizado para inferência

**Contras:**
- Requer recursos computacionais

**Decisão:** Essencial para a missão de IA local e gratuita.

### 4. **Por que ChromaDB?**

**Prós:**
- Vector store local
- API Python/JS
- Embeddings integrados
- Busca híbrida

**Contras:**
- Requer Python runtime

**Decisão:** Melhor solução para memória de longo prazo local.

---

## Próximos Passos

1. **Otimização de Performance**
   - Lazy loading de módulos
   - Code splitting no renderer
   - Cache agressivo de embeddings

2. **Melhorias de Segurança**
   - Assinatura de plugins
   - Sandbox mais restritivo
   - Auditoria de comandos

3. **Escalabilidade**
   - Suporte a múltiplos workspaces
   - Sincronização entre instâncias
   - Cluster de modelos (futuro)

---

**Última atualização:** 2024-01-04  
**Versão:** 1.0.0
