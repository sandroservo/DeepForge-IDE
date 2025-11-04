# 🤝 Guia de Contribuição - DeepForge IDE

Obrigado por considerar contribuir com o DeepForge IDE! Este documento fornece diretrizes e melhores práticas para contribuir com o projeto.

## 📋 Índice

1. [Código de Conduta](#código-de-conduta)
2. [Como Posso Contribuir?](#como-posso-contribuir)
3. [Configuração do Ambiente](#configuração-do-ambiente)
4. [Processo de Desenvolvimento](#processo-de-desenvolvimento)
5. [Padrões de Código](#padrões-de-código)
6. [Commits e Pull Requests](#commits-e-pull-requests)
7. [Testes](#testes)
8. [Documentação](#documentação)
9. [Revisão de Código](#revisão-de-código)

---

## Código de Conduta

### Nosso Compromisso

Estamos comprometidos em fornecer uma experiência acolhedora e inspiradora para todos. Esperamos que todos os participantes:

- 🤝 Sejam respeitosos e inclusivos
- 💬 Usem linguagem acolhedora e inclusiva
- 🎯 Aceitem críticas construtivas
- 🌟 Foquem no que é melhor para a comunidade
- 🙏 Demonstrem empatia com outros membros

### Comportamentos Inaceitáveis

- ❌ Assédio, discriminação ou intimidação
- ❌ Linguagem ou imagens sexualizadas
- ❌ Ataques pessoais ou políticos
- ❌ Trolling ou comentários insultuosos
- ❌ Publicação de informações privadas sem permissão

---

## Como Posso Contribuir?

### 🐛 Reportando Bugs

Antes de criar um bug report, verifique se o problema já não foi reportado. Se encontrar um bug:

1. **Use o template de issue** para bugs
2. **Descreva o problema** claramente
3. **Forneça passos para reproduzir**
4. **Inclua informações do sistema**:
   - SO e versão
   - Versão do DeepForge IDE
   - Versão do Node.js
   - Logs relevantes

**Exemplo de Bug Report:**

```markdown
## Descrição
O editor trava ao abrir arquivos grandes (>10MB)

## Passos para Reproduzir
1. Abrir DeepForge IDE
2. File → Open
3. Selecionar arquivo > 10MB
4. Editor congela

## Comportamento Esperado
Editor deve abrir o arquivo com lazy loading

## Comportamento Atual
Aplicação congela e não responde

## Ambiente
- OS: Ubuntu 22.04
- DeepForge IDE: v0.1.0
- Node.js: v18.17.0

## Logs
[Anexar logs relevantes]
```

### 💡 Sugerindo Features

Para sugerir uma nova funcionalidade:

1. **Verifique se já não foi sugerida**
2. **Use o template de feature request**
3. **Descreva o problema** que a feature resolve
4. **Proponha uma solução**
5. **Considere alternativas**

**Exemplo de Feature Request:**

```markdown
## Problema
Atualmente não é possível comparar versões de arquivos lado a lado

## Solução Proposta
Adicionar um diff viewer integrado que permita:
- Comparar arquivo atual com versão do Git
- Comparar duas branches
- Merge visual de conflitos

## Alternativas Consideradas
- Usar ferramenta externa (menos integrado)
- Apenas mostrar diff textual (menos visual)

## Benefícios
- Melhor experiência de code review
- Resolução mais rápida de conflitos
- Integração com o agente de IA para sugerir merges
```

### 📝 Melhorando Documentação

Documentação é crucial! Você pode ajudar:

- Corrigindo erros de digitação ou gramática
- Adicionando exemplos de código
- Melhorando explicações
- Traduzindo documentação
- Criando tutoriais e guias

### 💻 Contribuindo com Código

1. **Escolha uma issue** (ou crie uma)
2. **Comente na issue** que você vai trabalhar nela
3. **Fork o repositório**
4. **Crie uma branch** para sua feature
5. **Desenvolva e teste**
6. **Envie um Pull Request**

---

## Configuração do Ambiente

### Pré-requisitos

```bash
# Versões mínimas
Node.js >= 18.0.0
npm >= 9.0.0
Git >= 2.30.0
```

### Setup Inicial

```bash
# 1. Fork e clone o repositório
git clone https://github.com/seu-usuario/deepforge-ide.git
cd deepforge-ide

# 2. Adicione o repositório original como upstream
git remote add upstream https://github.com/deepforge/deepforge-ide.git

# 3. Instale as dependências
npm install

# 4. Configure Ollama (para IA local)
# Instale Ollama: https://ollama.ai/
ollama pull llama3
ollama pull starcoder
ollama pull mistral

# 5. Configure o ambiente
cp .env.example .env
# Edite .env conforme necessário

# 6. Execute os testes
npm test

# 7. Inicie em modo desenvolvimento
npm run dev
```

### Estrutura do Projeto

```
deepforge-ide/
├── src/
│   ├── main/           # Electron main process
│   ├── renderer/       # React UI
│   ├── preload/        # Preload scripts
│   └── backend/        # NestJS backend
├── tests/
│   ├── unit/           # Testes unitários
│   ├── integration/    # Testes de integração
│   └── e2e/            # Testes end-to-end
├── docs/               # Documentação
├── scripts/            # Scripts de build e deploy
└── resources/          # Assets e recursos
```

---

## Processo de Desenvolvimento

### 1. Criando uma Branch

Use nomes descritivos seguindo o padrão:

```bash
# Features
git checkout -b feature/nome-da-feature

# Bug fixes
git checkout -b fix/descricao-do-bug

# Documentação
git checkout -b docs/descricao-da-mudanca

# Refatoração
git checkout -b refactor/descricao

# Performance
git checkout -b perf/descricao
```

### 2. Desenvolvendo

```bash
# Mantenha sua branch atualizada
git fetch upstream
git rebase upstream/main

# Desenvolva em pequenos commits
git add .
git commit -m "feat: adiciona funcionalidade X"

# Execute testes frequentemente
npm test

# Verifique linting
npm run lint

# Formate o código
npm run format
```

### 3. Testando

```bash
# Testes unitários
npm run test:unit

# Testes de integração
npm run test:integration

# Testes E2E
npm run test:e2e

# Cobertura de testes
npm run test:coverage

# Testes em watch mode
npm run test:watch
```

---

## Padrões de Código

### TypeScript

```typescript
// ✅ BOM: Tipos explícitos e interfaces bem definidas
interface UserConfig {
  theme: 'light' | 'dark';
  fontSize: number;
  autoSave: boolean;
}

function updateConfig(config: Partial<UserConfig>): void {
  // implementação
}

// ❌ RUIM: Tipos any e implícitos
function updateConfig(config: any) {
  // implementação
}
```

### React Components

```typescript
// ✅ BOM: Functional components com TypeScript
interface EditorProps {
  initialValue: string;
  language: string;
  onChange: (value: string) => void;
}

export const Editor: React.FC<EditorProps> = ({ 
  initialValue, 
  language, 
  onChange 
}) => {
  // implementação
  return <div>...</div>;
};

// ❌ RUIM: Sem tipos
export const Editor = (props) => {
  return <div>...</div>;
};
```

### Naming Conventions

```typescript
// Classes: PascalCase
class AIAgentService {}

// Interfaces: PascalCase com prefixo I (opcional)
interface IPlugin {}

// Funções e variáveis: camelCase
const getUserConfig = () => {};
let isEnabled = true;

// Constantes: UPPER_SNAKE_CASE
const MAX_FILE_SIZE = 10 * 1024 * 1024;

// Componentes React: PascalCase
const EditorPanel = () => {};

// Arquivos: kebab-case
// editor-panel.tsx
// ai-agent.service.ts
```

### Organização de Imports

```typescript
// 1. Imports externos
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

// 2. Imports internos (absolutos)
import { AIAgentService } from '@/services/ai-agent';
import { useEditor } from '@/hooks/use-editor';

// 3. Imports relativos
import { EditorToolbar } from './editor-toolbar';
import { EditorStatusBar } from './editor-status-bar';

// 4. Imports de tipos
import type { EditorConfig } from '@/types';

// 5. Imports de estilos
import './editor.css';
```

### Comentários

```typescript
// ✅ BOM: Comentários úteis que explicam o "porquê"
// Usamos debounce aqui para evitar múltiplas chamadas à API
// durante a digitação rápida do usuário
const debouncedSave = debounce(saveFile, 500);

// ❌ RUIM: Comentários que explicam o "o quê" (óbvio no código)
// Incrementa o contador
counter++;
```

### Error Handling

```typescript
// ✅ BOM: Tratamento específico de erros
try {
  const result = await aiAgent.generateCode(prompt);
  return result;
} catch (error) {
  if (error instanceof NetworkError) {
    logger.error('Network error during code generation', error);
    throw new UserFacingError('Não foi possível conectar ao serviço de IA');
  }
  
  if (error instanceof ValidationError) {
    logger.warn('Invalid prompt provided', error);
    throw new UserFacingError('Prompt inválido. Por favor, reformule sua solicitação');
  }
  
  // Erro desconhecido
  logger.error('Unexpected error during code generation', error);
  throw new UserFacingError('Erro inesperado. Por favor, tente novamente');
}

// ❌ RUIM: Engolir erros ou tratamento genérico
try {
  const result = await aiAgent.generateCode(prompt);
  return result;
} catch (error) {
  console.log(error); // Apenas log, sem tratamento
}
```

---

## Commits e Pull Requests

### Conventional Commits

Usamos [Conventional Commits](https://www.conventionalcommits.org/) para mensagens de commit:

```bash
# Formato
<tipo>(<escopo>): <descrição>

[corpo opcional]

[rodapé opcional]
```

**Tipos:**
- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Apenas documentação
- `style`: Formatação, ponto e vírgula, etc (sem mudança de código)
- `refactor`: Refatoração de código
- `perf`: Melhoria de performance
- `test`: Adição ou correção de testes
- `chore`: Tarefas de build, configuração, etc

**Exemplos:**

```bash
# Feature
feat(editor): adiciona suporte a split view

# Bug fix
fix(terminal): corrige crash ao executar comando longo

# Documentação
docs(api): atualiza documentação de plugins

# Breaking change
feat(ai)!: muda interface do AIAgentService

BREAKING CHANGE: O método generateCode agora retorna Promise<CodeGeneration>
ao invés de Promise<string>
```

### Pull Request Guidelines

#### Antes de Enviar

- [ ] Código segue os padrões do projeto
- [ ] Testes passam localmente
- [ ] Documentação atualizada (se necessário)
- [ ] Commits seguem Conventional Commits
- [ ] Branch está atualizada com main

#### Template de PR

```markdown
## Descrição
[Descreva as mudanças realizadas]

## Tipo de Mudança
- [ ] Bug fix (mudança que corrige um problema)
- [ ] Nova feature (mudança que adiciona funcionalidade)
- [ ] Breaking change (mudança que quebra compatibilidade)
- [ ] Documentação

## Como Testar
1. [Passo 1]
2. [Passo 2]
3. [Passo 3]

## Checklist
- [ ] Meu código segue os padrões do projeto
- [ ] Realizei self-review do código
- [ ] Comentei código complexo
- [ ] Atualizei a documentação
- [ ] Minhas mudanças não geram novos warnings
- [ ] Adicionei testes que provam que minha correção/feature funciona
- [ ] Testes unitários passam localmente
- [ ] Testes E2E passam localmente

## Screenshots (se aplicável)
[Adicione screenshots]

## Issues Relacionadas
Closes #123
Related to #456
```

---

## Testes

### Estrutura de Testes

```typescript
// tests/unit/services/ai-agent.service.spec.ts
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { AIAgentService } from '@/services/ai-agent';

describe('AIAgentService', () => {
  let service: AIAgentService;
  
  beforeEach(() => {
    service = new AIAgentService();
  });
  
  describe('generateCode', () => {
    it('should generate code from prompt', async () => {
      // Arrange
      const prompt = 'Create a function that adds two numbers';
      
      // Act
      const result = await service.generateCode(prompt);
      
      // Assert
      expect(result.code).toContain('function');
      expect(result.language).toBe('typescript');
    });
    
    it('should throw error for invalid prompt', async () => {
      // Arrange
      const prompt = '';
      
      // Act & Assert
      await expect(service.generateCode(prompt))
        .rejects
        .toThrow('Invalid prompt');
    });
  });
});
```

### Cobertura de Testes

Mantemos cobertura mínima de:
- **Statements**: 80%
- **Branches**: 75%
- **Functions**: 80%
- **Lines**: 80%

```bash
# Verificar cobertura
npm run test:coverage
```

---

## Documentação

### Documentando Código

```typescript
/**
 * Gera código baseado em um prompt usando IA.
 * 
 * @param prompt - Descrição do código a ser gerado
 * @param context - Contexto adicional do projeto
 * @returns Promise com o código gerado e metadados
 * 
 * @throws {ValidationError} Se o prompt for inválido
 * @throws {NetworkError} Se houver erro de conexão com o modelo
 * 
 * @example
 * ```typescript
 * const result = await aiAgent.generateCode(
 *   'Create a React component',
 *   { framework: 'react', typescript: true }
 * );
 * console.log(result.code);
 * ```
 */
async generateCode(
  prompt: string,
  context?: CodeContext
): Promise<CodeGeneration> {
  // implementação
}
```

### Atualizando Documentação

Ao adicionar features, atualize:

1. **README.md** - Se for feature principal
2. **docs/ARCHITECTURE.md** - Se afetar arquitetura
3. **docs/API.md** - Se for API pública
4. **Comentários no código** - Sempre
5. **CHANGELOG.md** - Sempre

---

## Revisão de Código

### Como Revisor

- ✅ Seja construtivo e respeitoso
- ✅ Explique o "porquê" das sugestões
- ✅ Aprove quando estiver satisfeito
- ✅ Teste localmente quando possível

### Como Autor

- ✅ Responda a todos os comentários
- ✅ Faça mudanças solicitadas
- ✅ Agradeça feedback construtivo
- ✅ Peça esclarecimentos quando necessário

### Checklist de Review

- [ ] Código é legível e bem estruturado
- [ ] Testes cobrem casos principais
- [ ] Documentação está atualizada
- [ ] Não há código comentado desnecessário
- [ ] Não há console.logs esquecidos
- [ ] Performance é aceitável
- [ ] Segurança foi considerada
- [ ] Acessibilidade foi considerada (UI)

---

## Perguntas Frequentes

### Como faço para sincronizar meu fork?

```bash
git fetch upstream
git checkout main
git merge upstream/main
git push origin main
```

### Posso trabalhar em múltiplas features ao mesmo tempo?

Sim, mas use branches separadas:

```bash
git checkout -b feature/feature-1
# trabalhe na feature 1

git checkout main
git checkout -b feature/feature-2
# trabalhe na feature 2
```

### Meu PR foi rejeitado, e agora?

Não desanime! Leia os comentários, faça as mudanças solicitadas e atualize o PR.

### Como adiciono um novo modelo de IA?

Veja o guia em [docs/guides/adding-models.md](docs/guides/adding-models.md).

---

## Recursos Adicionais

- 📖 [Documentação Completa](docs/)
- 🏗️ [Arquitetura](docs/ARCHITECTURE.md)
- 🔌 [API de Plugins](docs/API.md)
- 🗺️ [Roadmap](ROADMAP.md)
- 💬 [Discord](https://discord.gg/deepforge)
- 🐦 [Twitter](https://twitter.com/DeepForgeIDE)

---

## Agradecimentos

Obrigado por contribuir com o DeepForge IDE! Cada contribuição, por menor que seja, faz diferença. 🙏

---

**Dúvidas?** Abra uma [discussão](https://github.com/deepforge/deepforge-ide/discussions) ou entre em nosso [Discord](https://discord.gg/deepforge).
