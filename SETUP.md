# 🚀 Guia de Instalação e Configuração - DeepForge IDE

Este guia fornece instruções detalhadas para instalar e configurar o DeepForge IDE em diferentes sistemas operacionais.

## 📋 Índice

1. [Requisitos do Sistema](#requisitos-do-sistema)
2. [Instalação Rápida](#instalação-rápida)
3. [Instalação Detalhada](#instalação-detalhada)
4. [Configuração de Modelos de IA](#configuração-de-modelos-de-ia)
5. [Configuração Avançada](#configuração-avançada)
6. [Solução de Problemas](#solução-de-problemas)
7. [Desinstalação](#desinstalação)

---

## Requisitos do Sistema

### Requisitos Mínimos

| Componente | Requisito |
|------------|-----------|
| **CPU** | Intel Core i5 ou AMD Ryzen 5 (4 cores) |
| **RAM** | 8 GB |
| **Armazenamento** | 10 GB de espaço livre |
| **GPU** | Não obrigatória (mas recomendada para modelos grandes) |
| **SO** | Windows 10+, macOS 11+, Linux (Ubuntu 20.04+) |

### Requisitos Recomendados

| Componente | Requisito |
|------------|-----------|
| **CPU** | Intel Core i7/i9 ou AMD Ryzen 7/9 (8+ cores) |
| **RAM** | 16 GB ou mais |
| **Armazenamento** | 50 GB SSD |
| **GPU** | NVIDIA RTX 3060+ (12GB VRAM) ou AMD equivalente |
| **SO** | Windows 11, macOS 13+, Linux (Ubuntu 22.04+) |

### Software Necessário

- **Node.js** >= 18.0.0 ([Download](https://nodejs.org/))
- **npm** >= 9.0.0 (incluído com Node.js)
- **Git** >= 2.30.0 ([Download](https://git-scm.com/))
- **Ollama** (para modelos locais) ([Download](https://ollama.ai/))

---

## Instalação Rápida

### Usando Instalador (Recomendado)

#### Windows

```powershell
# Baixe o instalador
# https://github.com/deepforge/deepforge-ide/releases/latest/download/DeepForge-Setup.exe

# Execute o instalador
.\DeepForge-Setup.exe

# Ou via winget
winget install DeepForge.IDE
```

#### macOS

```bash
# Baixe o instalador
# https://github.com/deepforge/deepforge-ide/releases/latest/download/DeepForge.dmg

# Ou via Homebrew
brew install --cask deepforge-ide
```

#### Linux

```bash
# Ubuntu/Debian
wget https://github.com/deepforge/deepforge-ide/releases/latest/download/deepforge-ide_amd64.deb
sudo dpkg -i deepforge-ide_amd64.deb

# Fedora/RHEL
wget https://github.com/deepforge/deepforge-ide/releases/latest/download/deepforge-ide.rpm
sudo rpm -i deepforge-ide.rpm

# Arch Linux (AUR)
yay -S deepforge-ide

# AppImage (universal)
wget https://github.com/deepforge/deepforge-ide/releases/latest/download/DeepForge-IDE.AppImage
chmod +x DeepForge-IDE.AppImage
./DeepForge-IDE.AppImage
```

---

## Instalação Detalhada

### 1. Instalar Dependências

#### Node.js e npm

**Windows:**
```powershell
# Via instalador oficial
# https://nodejs.org/

# Ou via Chocolatey
choco install nodejs

# Verificar instalação
node --version
npm --version
```

**macOS:**
```bash
# Via Homebrew
brew install node

# Verificar instalação
node --version
npm --version
```

**Linux:**
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Fedora
sudo dnf install nodejs

# Verificar instalação
node --version
npm --version
```

#### Git

**Windows:**
```powershell
# Via instalador oficial
# https://git-scm.com/

# Ou via Chocolatey
choco install git
```

**macOS:**
```bash
# Via Homebrew
brew install git

# Ou via Xcode Command Line Tools
xcode-select --install
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install git

# Fedora
sudo dnf install git
```

### 2. Instalar Ollama (Modelos de IA Local)

**Windows:**
```powershell
# Baixe e execute o instalador
# https://ollama.ai/download/windows

# Verificar instalação
ollama --version
```

**macOS:**
```bash
# Via instalador oficial
# https://ollama.ai/download/mac

# Ou via Homebrew
brew install ollama

# Verificar instalação
ollama --version
```

**Linux:**
```bash
# Script de instalação automática
curl -fsSL https://ollama.ai/install.sh | sh

# Verificar instalação
ollama --version

# Iniciar serviço (se não iniciar automaticamente)
sudo systemctl start ollama
sudo systemctl enable ollama
```

### 3. Clonar e Instalar DeepForge IDE

```bash
# Clone o repositório
git clone https://github.com/deepforge/deepforge-ide.git
cd deepforge-ide

# Instale as dependências
npm install

# Ou use yarn
yarn install

# Ou use pnpm
pnpm install
```

### 4. Configurar Variáveis de Ambiente

```bash
# Copie o arquivo de exemplo
cp .env.example .env

# Edite o arquivo .env
nano .env  # ou use seu editor preferido
```

**Exemplo de .env:**
```bash
# Configurações Gerais
NODE_ENV=development
LOG_LEVEL=info

# Ollama
OLLAMA_HOST=http://localhost:11434
OLLAMA_DEFAULT_MODEL=llama3

# ChromaDB
CHROMA_HOST=localhost
CHROMA_PORT=8000

# Configurações da Aplicação
APP_PORT=3000
APP_HOST=localhost

# Telemetria (opcional)
TELEMETRY_ENABLED=false

# Plugins
PLUGINS_ENABLED=true
PLUGINS_DIR=~/.deepforge/plugins
```

---

## Configuração de Modelos de IA

### 1. Baixar Modelos Recomendados

```bash
# Modelos essenciais (total: ~15GB)
ollama pull llama3:8b          # Chat geral e explicações
ollama pull starcoder:15b      # Geração de código
ollama pull mistral:7b         # Chat rápido

# Modelos opcionais (para melhor qualidade)
ollama pull llama3:70b         # Chat avançado (requer 40GB+ RAM)
ollama pull deepseek-coder:33b # Código avançado (requer 20GB+ RAM)
ollama pull codegem:7b        # Alternativa para código

# Modelo de embeddings (para contexto)
ollama pull nomic-embed-text   # Embeddings locais
```

### 2. Configurar Modelos no DeepForge

Execute o script de configuração:

```bash
# Script interativo de configuração
npm run setup:models

# Ou configure manualmente
npm run config:ai
```

**Configuração Manual:**

Edite `~/.deepforge/config.json`:

```json
{
  "ai": {
    "provider": "ollama",
    "models": {
      "chat": "llama3:8b",
      "codeGeneration": "starcoder:15b",
      "codeExplanation": "llama3:8b",
      "codeRefactoring": "deepseek-coder:6.7b",
      "embeddings": "nomic-embed-text"
    },
    "routing": {
      "enabled": true,
      "strategy": "task-based"
    },
    "cache": {
      "enabled": true,
      "ttl": 3600
    }
  }
}
```

### 3. Testar Modelos

```bash
# Teste de conectividade
npm run test:ai

# Teste interativo
npm run ai:chat
```

---

## Configuração Avançada

### GPU Acceleration (NVIDIA)

Para usar GPU com Ollama:

**Linux:**
```bash
# Instalar CUDA Toolkit
sudo apt-get install nvidia-cuda-toolkit

# Verificar instalação
nvidia-smi

# Ollama detectará automaticamente a GPU
ollama run llama3 --gpu
```

**Windows:**
```powershell
# Instalar CUDA Toolkit
# https://developer.nvidia.com/cuda-downloads

# Verificar instalação
nvidia-smi

# Ollama usará GPU automaticamente
```

### Configurar ChromaDB (Vector Store)

```bash
# Instalar ChromaDB
pip install chromadb

# Iniciar servidor ChromaDB
chroma run --path ~/.deepforge/chroma --port 8000

# Ou usar Docker
docker run -p 8000:8000 -v ~/.deepforge/chroma:/chroma/chroma chromadb/chroma
```

### Configurar Proxy

Se você está atrás de um proxy corporativo:

```bash
# Configure no .env
HTTP_PROXY=http://proxy.company.com:8080
HTTPS_PROXY=http://proxy.company.com:8080
NO_PROXY=localhost,127.0.0.1

# Ou configure globalmente
npm config set proxy http://proxy.company.com:8080
npm config set https-proxy http://proxy.company.com:8080
```

### Configurar Workspace Personalizado

```bash
# Criar diretório de workspace
mkdir -p ~/deepforge-workspace

# Configurar no DeepForge
# Settings → Workspace → Set Default Location
# Ou via CLI
npm run config:workspace -- --path ~/deepforge-workspace
```

---

## Executando o DeepForge IDE

### Modo Desenvolvimento

```bash
# Iniciar em modo desenvolvimento (hot reload)
npm run dev

# Ou com logs detalhados
npm run dev:verbose

# Ou com debugger
npm run dev:debug
```

### Modo Produção

```bash
# Build da aplicação
npm run build

# Executar versão de produção
npm start

# Ou criar instalador
npm run package
```

### Executar Testes

```bash
# Todos os testes
npm test

# Apenas testes unitários
npm run test:unit

# Apenas testes E2E
npm run test:e2e

# Com cobertura
npm run test:coverage
```

---

## Solução de Problemas

### Problema: Ollama não conecta

**Sintomas:**
```
Error: connect ECONNREFUSED 127.0.0.1:11434
```

**Solução:**
```bash
# Verificar se Ollama está rodando
ollama list

# Iniciar Ollama manualmente
ollama serve

# Verificar porta
netstat -an | grep 11434

# Reiniciar Ollama
# Linux/macOS
sudo systemctl restart ollama

# Windows
# Reinicie o serviço Ollama no Services.msc
```

### Problema: Modelos não baixam

**Sintomas:**
```
Error: failed to pull model
```

**Solução:**
```bash
# Verificar conexão com internet
ping ollama.ai

# Verificar espaço em disco
df -h  # Linux/macOS
wmic logicaldisk get size,freespace  # Windows

# Limpar cache do Ollama
ollama rm <model-name>
ollama pull <model-name>

# Verificar logs
ollama logs
```

### Problema: Aplicação não inicia

**Sintomas:**
```
Error: Electron failed to install correctly
```

**Solução:**
```bash
# Limpar cache do npm
npm cache clean --force

# Remover node_modules
rm -rf node_modules package-lock.json

# Reinstalar dependências
npm install

# Rebuild Electron
npm run rebuild

# Se ainda não funcionar, reinstalar Electron
npm install electron --force
```

### Problema: Alto uso de memória

**Sintomas:**
- Aplicação lenta
- Sistema travando

**Solução:**

1. **Usar modelos menores:**
```bash
# Trocar para modelos mais leves
ollama pull llama3:8b  # ao invés de llama3:70b
ollama pull mistral:7b
```

2. **Configurar limites de memória:**

Edite `~/.deepforge/config.json`:
```json
{
  "ai": {
    "memory": {
      "maxModelSize": "8GB",
      "contextWindow": 4096
    }
  }
}
```

3. **Fechar aplicações não usadas**

### Problema: Erro de permissão (Linux/macOS)

**Sintomas:**
```
Error: EACCES: permission denied
```

**Solução:**
```bash
# Dar permissões corretas
chmod +x DeepForge-IDE.AppImage

# Ou para diretório de instalação
sudo chown -R $USER:$USER ~/.deepforge

# Nunca use sudo para instalar pacotes npm globalmente
# Use nvm ao invés disso
```

### Problema: GPU não detectada

**Sintomas:**
```
Warning: GPU not found, using CPU
```

**Solução:**
```bash
# Verificar drivers NVIDIA
nvidia-smi

# Instalar drivers corretos
# Ubuntu
sudo ubuntu-drivers autoinstall

# Verificar CUDA
nvcc --version

# Reinstalar CUDA se necessário
# https://developer.nvidia.com/cuda-downloads
```

---

## Desinstalação

### Windows

```powershell
# Via Painel de Controle
# Configurações → Apps → DeepForge IDE → Desinstalar

# Ou via winget
winget uninstall DeepForge.IDE

# Remover dados do usuário (opcional)
Remove-Item -Recurse -Force "$env:APPDATA\DeepForge"
Remove-Item -Recurse -Force "$env:LOCALAPPDATA\DeepForge"
```

### macOS

```bash
# Remover aplicação
rm -rf /Applications/DeepForge\ IDE.app

# Remover dados do usuário (opcional)
rm -rf ~/Library/Application\ Support/DeepForge
rm -rf ~/Library/Preferences/com.deepforge.ide.plist
rm -rf ~/Library/Caches/DeepForge
```

### Linux

```bash
# Ubuntu/Debian
sudo apt-get remove deepforge-ide

# Fedora
sudo dnf remove deepforge-ide

# Remover dados do usuário (opcional)
rm -rf ~/.deepforge
rm -rf ~/.config/DeepForge
rm -rf ~/.cache/DeepForge
```

### Remover Ollama (Opcional)

```bash
# Linux
sudo systemctl stop ollama
sudo systemctl disable ollama
sudo rm /usr/local/bin/ollama
sudo rm -rf /usr/share/ollama

# macOS
brew uninstall ollama
rm -rf ~/.ollama

# Windows
# Desinstalar via Painel de Controle
# Remover C:\Users\<user>\.ollama
```

---

## Próximos Passos

Após a instalação:

1. 📖 Leia o [Guia de Início Rápido](docs/guides/quick-start.md)
2. 🎓 Explore os [Tutoriais](docs/guides/tutorials/)
3. 🔌 Instale [Plugins](docs/guides/plugins.md)
4. ⚙️ Personalize [Configurações](docs/guides/configuration.md)
5. 💬 Junte-se à [Comunidade](https://discord.gg/deepforge)

---

## Suporte

Precisa de ajuda?

- 📖 [Documentação](docs/)
- 💬 [Discord](https://discord.gg/deepforge)
- 🐛 [Issues](https://github.com/deepforge/deepforge-ide/issues)
- 📧 [Email](mailto:support@deepforge.dev)

---

**Última atualização:** 2024-01-04  
**Versão:** 1.0.0
