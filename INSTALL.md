# 📦 Guia de Instalação - DeepForge IDE

## Início Rápido

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar em modo desenvolvimento
npm run dev
```

---

## Instalação Detalhada

### 1. Pré-requisitos

Certifique-se de ter instalado:

- ✅ **Node.js** >= 18.0.0
- ✅ **npm** >= 9.0.0
- ✅ **Git**

Verificar versões:

```bash
node --version  # Deve ser >= 18.0.0
npm --version   # Deve ser >= 9.0.0
git --version   # Qualquer versão recente
```

### 2. Clonar o Repositório

```bash
git clone https://github.com/deepforge/deepforge-ide.git
cd deepforge-ide
```

### 3. Instalar Dependências

```bash
npm install
```

**Isso irá instalar:**
- Electron e suas dependências
- React e React DOM
- TypeScript e compiladores
- Vite para build
- Monaco Editor
- Todas as dev dependencies

**Tempo estimado**: 2-5 minutos (dependendo da conexão)

### 4. Configurar Ambiente

```bash
# Copiar arquivo de exemplo
cp .env.example .env

# Editar conforme necessário (opcional)
nano .env
```

### 5. Instalar Ollama (para IA local)

#### macOS / Linux

```bash
curl -fsSL https://ollama.ai/install.sh | sh
```

#### Windows

Baixe o instalador: https://ollama.ai/download/windows

#### Baixar Modelos

```bash
# Modelos essenciais (~15GB)
ollama pull llama3:8b
ollama pull starcoder:15b
ollama pull mistral:7b
```

---

## Executando a Aplicação

### Modo Desenvolvimento

```bash
npm run dev
```

Isso irá:
1. Iniciar Vite dev server (porta 5173)
2. Compilar TypeScript
3. Abrir Electron app
4. Habilitar hot reload

### Modo Produção

```bash
# Build
npm run build

# Executar
npm start
```

### Criar Instalador

```bash
# Para sua plataforma
npm run package

# Para todas as plataformas
npm run package:all
```

---

## Verificação da Instalação

### Checklist

- [ ] `npm install` executou sem erros
- [ ] `npm run dev` inicia a aplicação
- [ ] Janela do Electron abre
- [ ] UI renderiza corretamente
- [ ] Não há erros no console

### Testes

```bash
# Executar testes
npm test

# Verificar lint
npm run lint

# Verificar types
npm run typecheck
```

---

## Solução de Problemas

### Erro: `npm install` falha

**Solução 1**: Limpar cache

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**Solução 2**: Usar versão LTS do Node.js

```bash
# Instalar nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Instalar Node LTS
nvm install --lts
nvm use --lts
```

### Erro: Electron não inicia

**Solução**: Rebuild Electron

```bash
npm run rebuild
```

### Erro: Ollama não conecta

**Solução**: Verificar se Ollama está rodando

```bash
# Verificar status
ollama list

# Iniciar Ollama
ollama serve
```

### Erro: Porta 5173 em uso

**Solução**: Mudar porta no `vite.config.ts`

```typescript
server: {
  port: 5174, // Mudar para outra porta
}
```

---

## Estrutura Após Instalação

```
deepforge-ide/
├── node_modules/        # Dependências instaladas
├── dist/                # Build de produção (após npm run build)
├── out/                 # Instaladores (após npm run package)
├── src/                 # Código fonte
├── docs/                # Documentação
└── ...
```

---

## Próximos Passos

Após instalação bem-sucedida:

1. 📖 Leia o [Guia de Desenvolvimento](DEVELOPMENT.md)
2. 🎓 Explore os [Tutoriais](docs/guides/)
3. 🔧 Configure suas [Preferências](docs/guides/configuration.md)
4. 💻 Comece a [Desenvolver](CONTRIBUTING.md)

---

## Desinstalação

### Remover Projeto

```bash
cd ..
rm -rf deepforge-ide
```

### Remover Dependências Globais

```bash
# Remover Ollama (opcional)
# macOS
brew uninstall ollama

# Linux
sudo rm /usr/local/bin/ollama
```

---

## Suporte

Problemas na instalação?

- 💬 [Discord](https://discord.gg/deepforge)
- 🐛 [GitHub Issues](https://github.com/deepforge/deepforge-ide/issues)
- 📧 [Email](mailto:support@deepforge.dev)

---

**Instalação concluída! Bem-vindo ao DeepForge IDE! 🎉**
