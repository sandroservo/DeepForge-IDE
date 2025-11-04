# 🚀 Guia de Início Rápido - DeepForge IDE

Bem-vindo ao DeepForge IDE! Este guia vai te ajudar a começar em poucos minutos.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter:

- ✅ **Node.js** 18+ instalado
- ✅ **Ollama** instalado e rodando
- ✅ Pelo menos **8GB de RAM**
- ✅ **10GB de espaço livre** em disco

## 🎯 Instalação em 5 Minutos

### 1. Instalar DeepForge IDE

**Opção A: Instalador (Recomendado)**

```bash
# Windows
winget install DeepForge.IDE

# macOS
brew install --cask deepforge-ide

# Linux (Ubuntu/Debian)
wget https://deepforge.dev/download/deepforge-ide_amd64.deb
sudo dpkg -i deepforge-ide_amd64.deb
```

**Opção B: Código Fonte**

```bash
git clone https://github.com/deepforge/deepforge-ide.git
cd deepforge-ide
npm install
npm run dev
```

### 2. Instalar Ollama

```bash
# macOS/Linux
curl -fsSL https://ollama.ai/install.sh | sh

# Windows
# Baixe de https://ollama.ai/download/windows
```

### 3. Baixar Modelos de IA

```bash
# Modelos essenciais (~15GB)
ollama pull llama3:8b
ollama pull starcoder:15b
ollama pull mistral:7b
```

## 🎨 Primeiro Uso

### 1. Abrir DeepForge IDE

Execute o aplicativo instalado ou:

```bash
npm run dev  # Se instalou do código fonte
```

### 2. Criar ou Abrir Projeto

**Criar Novo Projeto:**
- `File → New Project` ou `Ctrl/Cmd + Shift + N`
- Escolha um template ou pasta vazia

**Abrir Projeto Existente:**
- `File → Open Folder` ou `Ctrl/Cmd + O`
- Selecione a pasta do projeto

### 3. Explorar a Interface

```
┌─────────────────────────────────────────────────────────┐
│  File  Edit  View  Terminal  Help          [_][□][X]   │
├──────┬──────────────────────────────────────────────────┤
│      │                                                   │
│ 📁   │  // src/index.ts                                 │
│ 📄   │  import { greet } from './utils';                │
│ 📄   │                                                   │
│ 📁   │  function main() {                               │
│      │    console.log(greet('World'));                  │
│      │  }                                                │
│      │                                                   │
│      │  main();                                          │
│      │                                                   │
├──────┼──────────────────────────────────────────────────┤
│ 💬   │  $ npm install                                   │
│ AI   │  added 42 packages in 3s                         │
│      │  $                                                │
└──────┴──────────────────────────────────────────────────┘
```

**Áreas Principais:**
- **Sidebar Esquerda**: Explorador de arquivos, busca, Git
- **Editor Central**: Editor de código Monaco
- **Terminal Inferior**: Terminal integrado
- **Chat IA (Direita)**: Assistente de IA contextual

## 🤖 Usando o Agente de IA

### Chat Contextual

1. Abra o chat: `Ctrl/Cmd + Shift + I`
2. Digite sua pergunta ou comando
3. A IA responderá com contexto do seu projeto

**Exemplos:**

```
Você: "Explique este código"
[Selecione código antes de perguntar]

Você: "Crie uma função que calcula fatorial"

Você: "Refatore este código para usar async/await"

Você: "Adicione testes para esta função"
```

### Sugestões Inline

1. Comece a digitar código
2. Pressione `Ctrl + Space` para autocomplete
3. A IA sugerirá código contextual

### Comandos Rápidos

| Comando | Atalho | Descrição |
|---------|--------|-----------|
| Explicar Código | `Ctrl/Cmd + E` | Explica código selecionado |
| Refatorar | `Ctrl/Cmd + R` | Sugere refatoração |
| Gerar Testes | `Ctrl/Cmd + Shift + T` | Gera testes unitários |
| Corrigir Erro | `Ctrl/Cmd + .` | Sugere correção para erro |
| Documentar | `Ctrl/Cmd + D` | Gera documentação |

## 💻 Terminal Integrado

### Abrir Terminal

- `Ctrl + `` (backtick)
- Ou `Terminal → New Terminal`

### Múltiplos Terminais

- `Ctrl + Shift + `` - Novo terminal
- `Ctrl + Tab` - Alternar entre terminais
- Clique no `+` no painel de terminais

### Executar Comandos

```bash
# Instalar dependências
npm install

# Executar projeto
npm start

# Executar testes
npm test

# Git
git status
git add .
git commit -m "feat: adiciona nova feature"
```

## 📁 Gerenciamento de Arquivos

### Criar Arquivos/Pastas

- **Novo Arquivo**: `Ctrl/Cmd + N`
- **Nova Pasta**: Clique direito no explorador → `New Folder`

### Buscar Arquivos

- **Busca Rápida**: `Ctrl/Cmd + P`
- **Busca em Arquivos**: `Ctrl/Cmd + Shift + F`

### Navegação

- **Ir para Definição**: `F12`
- **Ir para Referências**: `Shift + F12`
- **Voltar**: `Alt + ←`
- **Avançar**: `Alt + →`

## 🎨 Personalização

### Mudar Tema

1. `File → Preferences → Theme`
2. Escolha entre temas disponíveis
3. Ou instale temas da comunidade

### Configurar Atalhos

1. `File → Preferences → Keyboard Shortcuts`
2. Busque o comando
3. Clique e pressione novo atalho

### Configurações

1. `File → Preferences → Settings` ou `Ctrl/Cmd + ,`
2. Busque a configuração desejada
3. Modifique o valor

**Configurações Populares:**

```json
{
  "editor.fontSize": 14,
  "editor.tabSize": 2,
  "editor.wordWrap": "on",
  "terminal.integrated.fontSize": 12,
  "ai.autoSuggest": true,
  "ai.contextWindow": 4096
}
```

## 🔌 Instalar Plugins

### Via Interface

1. `View → Extensions` ou `Ctrl/Cmd + Shift + X`
2. Busque o plugin desejado
3. Clique em `Install`

### Via Linha de Comando

```bash
deepforge plugin install @deepforge/plugin-prettier
deepforge plugin install @deepforge/plugin-git-lens
```

### Plugins Recomendados

- **Prettier** - Formatação de código
- **GitLens** - Git avançado
- **ESLint** - Linting JavaScript/TypeScript
- **Docker** - Integração com Docker
- **REST Client** - Testar APIs

## 📚 Próximos Passos

Agora que você já sabe o básico:

1. 📖 Leia a [Documentação Completa](../README.md)
2. 🎓 Explore os [Tutoriais](tutorials/)
3. 🤝 Junte-se à [Comunidade](https://discord.gg/deepforge)
4. 🔌 Crie seu [Primeiro Plugin](plugin-development.md)
5. 💡 Compartilhe [Feedback](https://github.com/deepforge/deepforge-ide/discussions)

## ❓ Problemas Comuns

### IA não responde

**Solução:**
```bash
# Verificar se Ollama está rodando
ollama list

# Reiniciar Ollama
ollama serve
```

### Modelos não encontrados

**Solução:**
```bash
# Baixar modelos
ollama pull llama3:8b
ollama pull starcoder:15b
```

### Aplicação lenta

**Soluções:**
- Use modelos menores (7B ao invés de 70B)
- Feche aplicações não usadas
- Aumente RAM disponível
- Configure GPU se disponível

## 🆘 Precisa de Ajuda?

- 💬 [Discord](https://discord.gg/deepforge)
- 📖 [Documentação](../README.md)
- 🐛 [Reportar Bug](https://github.com/deepforge/deepforge-ide/issues)
- 📧 [Email](mailto:support@deepforge.dev)

---

**Divirta-se codificando com IA! 🚀**
