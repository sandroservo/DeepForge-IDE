# 🧠 DeepForge IDE

<div align="center">

![DeepForge IDE Logo](docs/assets/logo.png)

**Onde a IA e o código se encontram para criar sem limites.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![Electron](https://img.shields.io/badge/Electron-27.0.0-blue)](https://www.electronjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)](https://www.typescriptlang.org/)

[Documentação](docs/) | [Roadmap](ROADMAP.md) | [Contribuir](CONTRIBUTING.md) | [Changelog](CHANGELOG.md)

</div>

---

## 📖 Sobre o Projeto

**DeepForge IDE** é uma IDE open-source revolucionária com agente de programação autônomo e colaborativo, projetada para funcionar **100% localmente**, sem limites de créditos e sem dependência de servidores externos.

### 🎯 Missão

Democratizar o acesso à programação assistida por IA, oferecendo uma plataforma completa de desenvolvimento com inteligência artificial local, gratuita e ilimitada.

### ✨ Diferenciais

- 🔒 **Privacidade Total**: Todo código permanece na sua máquina
- 💰 **Gratuito e Ilimitado**: Sem custos por token ou limites de uso
- 🤖 **IA Local**: Múltiplos modelos open-source (Llama 3, Mistral, StarCoder, DeepSeek-Coder)
- 🚀 **Multiplataforma**: Windows, macOS e Linux via Electron
- 🧩 **Extensível**: Sistema de plugins com sandbox de segurança
- 🌐 **Offline-First**: Funciona completamente sem internet

---

## 🚀 Funcionalidades Principais

### 🤖 Agente de Programação Inteligente

- ✅ Entende contexto completo do projeto
- ✅ Sugere, corrige e explica código automaticamente
- ✅ Executa comandos e scripts sob demanda
- ✅ Aprende seu estilo de codificação
- ✅ Papéis especializados (analista, depurador, documentador, arquiteto)

### 💻 Ambiente de Desenvolvimento Unificado

- **Editor Monaco** (mesma base do VS Code)
- **Terminal Integrado** com suporte a múltiplos shells
- **Workspaces** e gerenciamento de projetos
- **Autocomplete Híbrido** (IA + histórico local)
- **Git Integrado** com interface visual
- **Depurador** multi-linguagem

### 🧠 Infraestrutura de IA Local

- **Orquestração de Modelos**: Roteamento dinâmico entre múltiplos LLMs
- **Backend Flexível**: Ollama e/ou vLLM
- **Embeddings Locais**: Para busca semântica e contexto
- **Memória de Longo Prazo**: ChromaDB para contexto persistente
- **API Plugável**: Suporte opcional para provedores externos

### 🎨 Interface Moderna

- **Electron App** desktop multiplataforma
- **React + TailwindCSS** para UI responsiva
- **Tema Dark** inspirado em IDEs modernas
- **Atalhos Personalizáveis** e paleta de comandos
- **Modo Offline Completo**

---

## 🛠️ Stack Tecnológica

### Frontend (Renderer)
- **React 18** - UI framework
- **TailwindCSS** - Estilização
- **Monaco Editor** - Editor de código
- **Zustand** - Gerenciamento de estado
- **React Router** - Roteamento

### App Shell (Electron)
- **Electron 27+** - Framework desktop
- **Context Isolation** - Segurança
- **IPC Seguro** - Comunicação entre processos
- **Electron Builder** - Empacotamento

### Backend/Serviços (Node.js)
- **NestJS** - Framework backend
- **LangChain** - Orquestração de IA
- **ChromaDB** - Vector store local
- **Ollama/vLLM** - Inferência de modelos
- **SQLite** - Banco de dados local

### Dev & Qualidade
- **TypeScript** - Tipagem estática
- **ESLint + Prettier** - Linting e formatação
- **Vitest** - Testes unitários
- **Playwright** - Testes E2E

---

## 📦 Instalação

### Pré-requisitos

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0 ou **yarn** >= 1.22.0
- **Git**
- **Ollama** (para modelos locais) - [Instalar Ollama](https://ollama.ai/)

### Instalação Rápida

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/deepforge-ide.git
cd deepforge-ide

# Instale as dependências
npm install

# Configure os modelos de IA locais
npm run setup:models

# Inicie em modo desenvolvimento
npm run dev
```

### Build para Produção

```bash
# Build completo
npm run build

# Criar instalador para sua plataforma
npm run package

# Criar instaladores para todas as plataformas
npm run package:all
```

Para instruções detalhadas, consulte [SETUP.md](SETUP.md).

---

## 🎮 Uso Rápido

### 1. Primeiro Acesso

Ao abrir o DeepForge IDE pela primeira vez:

1. Selecione ou crie um workspace
2. Configure os modelos de IA (automático se Ollama estiver instalado)
3. Escolha seu tema e preferências

### 2. Criando um Projeto

```bash
# Via interface
Ctrl/Cmd + Shift + N → Novo Projeto

# Via terminal integrado
mkdir meu-projeto && cd meu-projeto
npm init -y
```

### 3. Usando o Agente de IA

- **Chat Contextual**: `Ctrl/Cmd + Shift + I`
- **Sugestão Inline**: `Ctrl + Space`
- **Explicar Código**: Selecione código + `Ctrl/Cmd + E`
- **Refatorar**: Selecione código + `Ctrl/Cmd + R`
- **Gerar Testes**: `Ctrl/Cmd + Shift + T`

### 4. Comandos Principais

| Comando | Atalho | Descrição |
|---------|--------|-----------|
| Paleta de Comandos | `Ctrl/Cmd + Shift + P` | Acesso a todos os comandos |
| Buscar Arquivos | `Ctrl/Cmd + P` | Busca rápida de arquivos |
| Terminal | `Ctrl + `` | Abre/fecha terminal |
| Chat IA | `Ctrl/Cmd + Shift + I` | Abre chat com agente |
| Git | `Ctrl/Cmd + Shift + G` | Interface Git |

---

## 🏗️ Arquitetura

```
┌─────────────────────────────────────────────────────────┐
│                    Electron App                          │
├─────────────────────────────────────────────────────────┤
│  ┌─────────────┐  ┌──────────────┐  ┌───────────────┐  │
│  │   Renderer  │  │  Main Process│  │    Preload    │  │
│  │   (React)   │◄─┤     (IPC)    │◄─┤   (Bridge)    │  │
│  └─────────────┘  └──────────────┘  └───────────────┘  │
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│              Backend Services (NestJS)                   │
├─────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐│
│  │ AI Agent │  │  Vector  │  │   Git    │  │Terminal ││
│  │ Service  │  │  Store   │  │ Service  │  │ Service ││
│  └──────────┘  └──────────┘  └──────────┘  └─────────┘│
└─────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────┐
│                 AI Infrastructure                        │
├─────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │  Ollama  │  │  vLLM    │  │ ChromaDB │              │
│  │ (Models) │  │ (Models) │  │ (Vectors)│              │
│  └──────────┘  └──────────┘  └──────────┘              │
└─────────────────────────────────────────────────────────┘
```

Para detalhes completos, consulte [ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## 🔌 Plugins e Extensões

DeepForge IDE suporta plugins para estender funcionalidades:

```typescript
// exemplo-plugin/index.ts
import { Plugin } from '@deepforge/plugin-api';

export default class MeuPlugin implements Plugin {
  name = 'meu-plugin';
  version = '1.0.0';
  
  async activate(context) {
    // Registrar comandos, providers, etc.
    context.registerCommand('meu-comando', () => {
      console.log('Comando executado!');
    });
  }
}
```

Consulte [API.md](docs/API.md) para documentação completa de plugins.

---

## 🤝 Contribuindo

Contribuições são muito bem-vindas! Veja como você pode ajudar:

1. 🐛 **Reportar Bugs**: Abra uma [issue](https://github.com/seu-usuario/deepforge-ide/issues)
2. 💡 **Sugerir Features**: Compartilhe suas ideias
3. 📝 **Melhorar Documentação**: Corrija ou expanda a documentação
4. 💻 **Contribuir com Código**: Envie um Pull Request

### Processo de Contribuição

```bash
# 1. Fork o projeto
# 2. Clone seu fork
git clone https://github.com/seu-usuario/deepforge-ide.git

# 3. Crie uma branch
git checkout -b feature/minha-feature

# 4. Faça suas alterações e commit
git commit -m "feat: adiciona minha feature"

# 5. Push para seu fork
git push origin feature/minha-feature

# 6. Abra um Pull Request
```

Leia o guia completo em [CONTRIBUTING.md](CONTRIBUTING.md).

---

## 📋 Roadmap

### 🎯 Fase 1: MVP (Q1 2024)
- [x] Estrutura base do Electron
- [x] Editor Monaco integrado
- [ ] Terminal básico
- [ ] Integração com Ollama
- [ ] Chat contextual simples

### 🎯 Fase 2: Agente Inteligente (Q2 2024)
- [ ] Orquestração de múltiplos modelos
- [ ] Memória de longo prazo
- [ ] Execução de comandos controlada
- [ ] Papéis especializados

### 🎯 Fase 3: Colaboração (Q3 2024)
- [ ] Git integrado com UI
- [ ] Pair programming com IA
- [ ] Code review automatizado
- [ ] Compartilhamento de contexto

### 🎯 Fase 4: Ecossistema (Q4 2024)
- [ ] Marketplace de plugins
- [ ] Templates de projeto
- [ ] Integração com CI/CD
- [ ] Telemetria opcional (opt-in)

Veja o roadmap completo em [ROADMAP.md](ROADMAP.md).

---

## 📄 Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

---

## 🙏 Agradecimentos

- **Electron** - Framework desktop
- **Monaco Editor** - Editor de código do VS Code
- **Ollama** - Infraestrutura de modelos locais
- **LangChain** - Orquestração de IA
- **Comunidade Open Source** - Por todas as ferramentas incríveis

---

## 📞 Contato e Suporte

- 🐛 **Issues**: [GitHub Issues](https://github.com/seu-usuario/deepforge-ide/issues)
- 💬 **Discussões**: [GitHub Discussions](https://github.com/seu-usuario/deepforge-ide/discussions)
- 📧 **Email**: deepforge@example.com
- 🐦 **Twitter**: [@DeepForgeIDE](https://twitter.com/DeepForgeIDE)
- 💬 **Discord**: [Junte-se ao servidor](https://discord.gg/deepforge)

---

<div align="center">

**Feito com ❤️ pela comunidade DeepForge**

[⬆ Voltar ao topo](#-deepforge-ide)

</div>
