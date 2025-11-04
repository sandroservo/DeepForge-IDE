# 🔌 API e Sistema de Plugins - DeepForge IDE

Documentação completa da API pública e sistema de plugins do DeepForge IDE.

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Plugin API](#plugin-api)
3. [Core APIs](#core-apis)
4. [Extension Points](#extension-points)
5. [Exemplos de Plugins](#exemplos-de-plugins)
6. [Publicação de Plugins](#publicação-de-plugins)

---

## Visão Geral

DeepForge IDE oferece uma API extensível que permite criar plugins para adicionar novas funcionalidades, linguagens, temas e integrações.

### Características

- 🔒 **Sandbox Seguro**: Plugins executam em ambiente isolado
- 📦 **NPM Compatible**: Publique plugins como pacotes npm
- 🎨 **Extensível**: Múltiplos pontos de extensão
- 🔄 **Hot Reload**: Desenvolvimento com recarga automática
- 📝 **TypeScript First**: API totalmente tipada

---

## Plugin API

### Estrutura Básica

Todo plugin deve implementar a interface `Plugin`:

```typescript
import { Plugin, PluginContext } from '@deepforge/plugin-api';

export default class MyPlugin implements Plugin {
  // Metadados obrigatórios
  name = 'my-plugin';
  version = '1.0.0';
  description = 'Descrição do meu plugin';
  author = 'Seu Nome';
  
  // Metadados opcionais
  displayName = 'Meu Plugin';
  icon = 'icon.svg';
  homepage = 'https://github.com/user/my-plugin';
  repository = 'https://github.com/user/my-plugin';
  license = 'MIT';
  
  // Dependências (opcional)
  engines = {
    deepforge: '^1.0.0',
    node: '>=18.0.0'
  };
  
  // Permissões necessárias
  permissions = [
    'filesystem:read',
    'filesystem:write',
    'terminal:execute',
    'network:fetch'
  ];
  
  // Método de ativação (obrigatório)
  async activate(context: PluginContext): Promise<void> {
    // Inicialização do plugin
    console.log('Plugin ativado!');
    
    // Registrar comandos, providers, etc.
    this.registerCommands(context);
    this.registerProviders(context);
  }
  
  // Método de desativação (opcional)
  async deactivate(): Promise<void> {
    // Limpeza de recursos
    console.log('Plugin desativado!');
  }
  
  private registerCommands(context: PluginContext) {
    // Implementação
  }
  
  private registerProviders(context: PluginContext) {
    // Implementação
  }
}
```

### Plugin Context

O `PluginContext` fornece acesso às APIs do DeepForge:

```typescript
interface PluginContext {
  // Informações do plugin
  extensionPath: string;
  globalState: Memento;
  workspaceState: Memento;
  
  // APIs principais
  commands: CommandRegistry;
  editor: EditorAPI;
  workspace: WorkspaceAPI;
  terminal: TerminalAPI;
  ai: AIAPI;
  ui: UIAPI;
  
  // Utilitários
  logger: Logger;
  config: ConfigAPI;
  
  // Subscrições (para cleanup automático)
  subscriptions: Disposable[];
}
```

---

## Core APIs

### 1. Command API

Registre comandos personalizados:

```typescript
// Registrar comando simples
context.commands.register('myPlugin.helloWorld', () => {
  context.ui.showMessage('Hello World!');
});

// Comando com argumentos
context.commands.register('myPlugin.greet', (name: string) => {
  context.ui.showMessage(`Hello, ${name}!`);
});

// Comando assíncrono
context.commands.register('myPlugin.fetchData', async () => {
  const data = await fetch('https://api.example.com/data');
  return data.json();
});

// Executar comando
await context.commands.execute('myPlugin.helloWorld');
await context.commands.execute('myPlugin.greet', 'John');
```

### 2. Editor API

Interaja com o editor de código:

```typescript
// Obter editor ativo
const editor = context.editor.getActiveEditor();

if (editor) {
  // Obter documento
  const document = editor.document;
  console.log('Arquivo:', document.fileName);
  console.log('Linguagem:', document.languageId);
  console.log('Conteúdo:', document.getText());
  
  // Obter seleção
  const selection = editor.selection;
  const selectedText = document.getText(selection);
  
  // Inserir texto
  await editor.edit(editBuilder => {
    editBuilder.insert(editor.selection.start, 'Hello World!');
  });
  
  // Substituir texto
  await editor.edit(editBuilder => {
    editBuilder.replace(editor.selection, 'New Text');
  });
  
  // Deletar texto
  await editor.edit(editBuilder => {
    editBuilder.delete(editor.selection);
  });
  
  // Mover cursor
  editor.selection = new Selection(0, 0, 0, 0);
  
  // Revelar linha
  editor.revealLine(10);
}

// Abrir arquivo
const doc = await context.workspace.openTextDocument('/path/to/file.ts');
await context.editor.showTextDocument(doc);

// Criar novo arquivo
const newDoc = await context.workspace.openTextDocument({
  content: '// New file',
  language: 'typescript'
});
await context.editor.showTextDocument(newDoc);

// Observar mudanças no editor
context.editor.onDidChangeActiveEditor(editor => {
  console.log('Editor ativo mudou:', editor?.document.fileName);
});

context.editor.onDidChangeTextDocument(event => {
  console.log('Documento mudou:', event.document.fileName);
  console.log('Mudanças:', event.contentChanges);
});
```

### 3. Workspace API

Gerencie arquivos e projetos:

```typescript
// Obter workspace root
const workspaceRoot = context.workspace.rootPath;

// Listar arquivos
const files = await context.workspace.findFiles('**/*.ts', '**/node_modules/**');

// Ler arquivo
const content = await context.workspace.readFile('/path/to/file.ts');

// Escrever arquivo
await context.workspace.writeFile('/path/to/file.ts', 'content');

// Deletar arquivo
await context.workspace.deleteFile('/path/to/file.ts');

// Criar diretório
await context.workspace.createDirectory('/path/to/dir');

// Observar mudanças em arquivos
const watcher = context.workspace.createFileSystemWatcher('**/*.ts');

watcher.onDidCreate(uri => {
  console.log('Arquivo criado:', uri.path);
});

watcher.onDidChange(uri => {
  console.log('Arquivo modificado:', uri.path);
});

watcher.onDidDelete(uri => {
  console.log('Arquivo deletado:', uri.path);
});

// Obter configuração do workspace
const config = context.workspace.getConfiguration('myPlugin');
const mySetting = config.get<string>('mySetting', 'default');

// Atualizar configuração
await config.update('mySetting', 'newValue');
```

### 4. Terminal API

Execute comandos e gerencie terminais:

```typescript
// Criar terminal
const terminal = context.terminal.create({
  name: 'My Terminal',
  cwd: context.workspace.rootPath,
  env: { MY_VAR: 'value' }
});

// Mostrar terminal
terminal.show();

// Enviar comando
terminal.sendText('npm install');

// Executar comando e capturar output
const result = await context.terminal.execute('git status', {
  cwd: context.workspace.rootPath
});

console.log('Output:', result.stdout);
console.log('Errors:', result.stderr);
console.log('Exit code:', result.exitCode);

// Observar output
terminal.onDidWriteData(data => {
  console.log('Terminal output:', data);
});

// Fechar terminal
terminal.dispose();
```

### 5. AI API

Integre com o agente de IA:

```typescript
// Chat com IA
const response = await context.ai.chat({
  message: 'Explique este código',
  context: {
    code: editor.document.getText(editor.selection),
    language: editor.document.languageId
  }
});

console.log('Resposta:', response.message);

// Gerar código
const codeGen = await context.ai.generateCode({
  prompt: 'Criar função que calcula fatorial',
  language: 'typescript',
  context: {
    currentFile: editor.document.fileName,
    imports: extractImports(editor.document)
  }
});

console.log('Código gerado:', codeGen.code);

// Inserir no editor
await editor.edit(editBuilder => {
  editBuilder.insert(editor.selection.start, codeGen.code);
});

// Refatorar código
const refactored = await context.ai.refactor({
  code: editor.document.getText(editor.selection),
  instruction: 'Extrair para função separada',
  language: editor.document.languageId
});

// Explicar código
const explanation = await context.ai.explain({
  code: editor.document.getText(editor.selection),
  language: editor.document.languageId
});

context.ui.showMessage(explanation.text);

// Streaming de resposta
const stream = context.ai.streamChat({
  message: 'Conte uma história longa'
});

for await (const chunk of stream) {
  process.stdout.write(chunk);
}
```

### 6. UI API

Interaja com a interface do usuário:

```typescript
// Mostrar mensagem
context.ui.showMessage('Operação concluída!');

// Mensagem de erro
context.ui.showErrorMessage('Algo deu errado!');

// Mensagem de aviso
context.ui.showWarningMessage('Atenção!');

// Mensagem com ações
const action = await context.ui.showMessage(
  'Deseja salvar as mudanças?',
  'Sim',
  'Não',
  'Cancelar'
);

if (action === 'Sim') {
  await context.workspace.save();
}

// Input do usuário
const name = await context.ui.showInputBox({
  prompt: 'Digite seu nome',
  placeholder: 'John Doe',
  validateInput: (value) => {
    if (!value) return 'Nome é obrigatório';
    if (value.length < 3) return 'Nome muito curto';
    return null;
  }
});

// Quick pick (seleção)
const option = await context.ui.showQuickPick(
  ['Opção 1', 'Opção 2', 'Opção 3'],
  {
    placeHolder: 'Selecione uma opção',
    canPickMany: false
  }
);

// Quick pick com objetos
interface MyItem {
  label: string;
  description: string;
  value: any;
}

const item = await context.ui.showQuickPick<MyItem>(
  [
    { label: 'Item 1', description: 'Descrição 1', value: 1 },
    { label: 'Item 2', description: 'Descrição 2', value: 2 }
  ],
  {
    placeHolder: 'Selecione um item'
  }
);

// Progress indicator
await context.ui.withProgress(
  {
    title: 'Processando...',
    cancellable: true
  },
  async (progress, token) => {
    for (let i = 0; i < 100; i++) {
      if (token.isCancellationRequested) {
        break;
      }
      
      progress.report({
        message: `Processando ${i}%`,
        increment: 1
      });
      
      await sleep(100);
    }
  }
);

// Notificação
context.ui.showNotification({
  title: 'Tarefa Concluída',
  message: 'Seu código foi gerado com sucesso!',
  type: 'success'
});

// Abrir URL externa
context.ui.openExternal('https://deepforge.dev');

// Abrir arquivo no sistema
context.ui.openFile('/path/to/file.pdf');
```

---

## Extension Points

### 1. Language Support

Adicione suporte a novas linguagens:

```typescript
class MyLanguagePlugin implements Plugin {
  name = 'my-language-support';
  version = '1.0.0';
  
  async activate(context: PluginContext) {
    // Registrar linguagem
    context.languages.register({
      id: 'mylang',
      extensions: ['.ml'],
      aliases: ['MyLang', 'mylang'],
      configuration: './language-configuration.json'
    });
    
    // Syntax highlighting
    context.languages.setTokensProvider('mylang', {
      getInitialState: () => new MyLangState(),
      tokenize: (line, state) => {
        // Implementar tokenização
        return {
          tokens: [...],
          endState: state
        };
      }
    });
    
    // Autocomplete
    context.languages.registerCompletionProvider('mylang', {
      provideCompletionItems: async (document, position) => {
        // Retornar sugestões
        return [
          {
            label: 'myFunction',
            kind: CompletionItemKind.Function,
            insertText: 'myFunction()',
            documentation: 'Minha função'
          }
        ];
      }
    });
    
    // Hover information
    context.languages.registerHoverProvider('mylang', {
      provideHover: async (document, position) => {
        const word = document.getWordRangeAtPosition(position);
        return {
          contents: ['Informação sobre: ' + word]
        };
      }
    });
    
    // Definição (Go to Definition)
    context.languages.registerDefinitionProvider('mylang', {
      provideDefinition: async (document, position) => {
        // Retornar localização da definição
        return {
          uri: document.uri,
          range: new Range(10, 0, 10, 10)
        };
      }
    });
    
    // Formatação
    context.languages.registerDocumentFormattingProvider('mylang', {
      provideDocumentFormattingEdits: async (document) => {
        // Retornar edições de formatação
        return [];
      }
    });
  }
}
```

### 2. Theme Provider

Crie temas personalizados:

```typescript
class MyThemePlugin implements Plugin {
  name = 'my-theme';
  version = '1.0.0';
  
  async activate(context: PluginContext) {
    context.themes.register({
      id: 'my-dark-theme',
      label: 'My Dark Theme',
      type: 'dark',
      colors: {
        'editor.background': '#1e1e1e',
        'editor.foreground': '#d4d4d4',
        'editor.lineHighlightBackground': '#2a2a2a',
        'editorCursor.foreground': '#ffffff',
        // ... mais cores
      },
      tokenColors: [
        {
          scope: ['comment'],
          settings: {
            foreground: '#6A9955',
            fontStyle: 'italic'
          }
        },
        {
          scope: ['keyword'],
          settings: {
            foreground: '#569CD6'
          }
        },
        // ... mais tokens
      ]
    });
  }
}
```

### 3. Debugger Provider

Adicione suporte a debugging:

```typescript
class MyDebuggerPlugin implements Plugin {
  name = 'my-debugger';
  version = '1.0.0';
  
  async activate(context: PluginContext) {
    context.debug.registerDebugAdapterProvider('mylang', {
      provideDebugAdapter: (session) => {
        return new MyDebugAdapter(session);
      }
    });
    
    // Configuração de debug
    context.debug.registerDebugConfigurationProvider('mylang', {
      provideDebugConfigurations: async () => {
        return [
          {
            type: 'mylang',
            request: 'launch',
            name: 'Launch MyLang',
            program: '${file}'
          }
        ];
      }
    });
  }
}

class MyDebugAdapter {
  // Implementar protocolo de debug
}
```

### 4. AI Tool Provider

Adicione ferramentas customizadas para o agente de IA:

```typescript
class MyAIToolPlugin implements Plugin {
  name = 'my-ai-tool';
  version = '1.0.0';
  
  async activate(context: PluginContext) {
    // Registrar ferramenta customizada
    context.ai.registerTool({
      name: 'searchDocumentation',
      description: 'Busca na documentação oficial',
      parameters: {
        type: 'object',
        properties: {
          query: {
            type: 'string',
            description: 'Termo de busca'
          },
          language: {
            type: 'string',
            enum: ['javascript', 'python', 'typescript']
          }
        },
        required: ['query']
      },
      execute: async (params) => {
        const { query, language } = params;
        
        // Implementar busca
        const results = await searchDocs(query, language);
        
        return {
          results: results.map(r => ({
            title: r.title,
            url: r.url,
            snippet: r.snippet
          }))
        };
      }
    });
  }
}
```

---

## Exemplos de Plugins

### Exemplo 1: Plugin de Formatação

```typescript
import { Plugin, PluginContext } from '@deepforge/plugin-api';
import prettier from 'prettier';

export default class PrettierPlugin implements Plugin {
  name = 'prettier-formatter';
  version = '1.0.0';
  description = 'Formata código usando Prettier';
  
  permissions = ['filesystem:read'];
  
  async activate(context: PluginContext) {
    // Comando de formatação
    context.commands.register('prettier.format', async () => {
      const editor = context.editor.getActiveEditor();
      if (!editor) return;
      
      const document = editor.document;
      const text = document.getText();
      
      try {
        const formatted = await prettier.format(text, {
          parser: this.getParser(document.languageId),
          semi: true,
          singleQuote: true,
          tabWidth: 2
        });
        
        await editor.edit(editBuilder => {
          const fullRange = new Range(
            0, 0,
            document.lineCount, 0
          );
          editBuilder.replace(fullRange, formatted);
        });
        
        context.ui.showMessage('Código formatado!');
      } catch (error) {
        context.ui.showErrorMessage(`Erro ao formatar: ${error.message}`);
      }
    });
    
    // Formatação automática ao salvar
    context.workspace.onWillSaveTextDocument(async event => {
      const config = context.workspace.getConfiguration('prettier');
      if (config.get('formatOnSave')) {
        await context.commands.execute('prettier.format');
      }
    });
  }
  
  private getParser(languageId: string): string {
    const parsers: Record<string, string> = {
      'javascript': 'babel',
      'typescript': 'typescript',
      'json': 'json',
      'html': 'html',
      'css': 'css'
    };
    return parsers[languageId] || 'babel';
  }
}
```

### Exemplo 2: Plugin de Git

```typescript
import { Plugin, PluginContext } from '@deepforge/plugin-api';
import simpleGit, { SimpleGit } from 'simple-git';

export default class GitPlugin implements Plugin {
  name = 'git-integration';
  version = '1.0.0';
  
  private git!: SimpleGit;
  
  async activate(context: PluginContext) {
    this.git = simpleGit(context.workspace.rootPath);
    
    // Comando: Git Status
    context.commands.register('git.status', async () => {
      const status = await this.git.status();
      
      const items = [
        ...status.modified.map(f => `M ${f}`),
        ...status.created.map(f => `A ${f}`),
        ...status.deleted.map(f => `D ${f}`)
      ];
      
      if (items.length === 0) {
        context.ui.showMessage('Working tree clean');
        return;
      }
      
      await context.ui.showQuickPick(items, {
        placeHolder: 'Git Status'
      });
    });
    
    // Comando: Git Commit
    context.commands.register('git.commit', async () => {
      const message = await context.ui.showInputBox({
        prompt: 'Commit message',
        validateInput: (value) => {
          if (!value) return 'Message is required';
          return null;
        }
      });
      
      if (message) {
        await this.git.add('.');
        await this.git.commit(message);
        context.ui.showMessage('Changes committed!');
      }
    });
    
    // Comando: Git Push
    context.commands.register('git.push', async () => {
      await context.ui.withProgress(
        { title: 'Pushing to remote...' },
        async () => {
          await this.git.push();
        }
      );
      context.ui.showMessage('Pushed successfully!');
    });
  }
}
```

### Exemplo 3: Plugin de Snippets

```typescript
import { Plugin, PluginContext } from '@deepforge/plugin-api';

export default class SnippetsPlugin implements Plugin {
  name = 'custom-snippets';
  version = '1.0.0';
  
  async activate(context: PluginContext) {
    // Registrar snippets para TypeScript
    context.languages.registerCompletionProvider('typescript', {
      provideCompletionItems: async (document, position) => {
        const snippets = [
          {
            label: 'comp',
            kind: CompletionItemKind.Snippet,
            insertText: [
              'interface ${1:Props} {',
              '  $2',
              '}',
              '',
              'export const ${3:Component}: React.FC<${1:Props}> = (props) => {',
              '  return (',
              '    <div>',
              '      $0',
              '    </div>',
              '  );',
              '};'
            ].join('\n'),
            insertTextFormat: InsertTextFormat.Snippet,
            documentation: 'React Functional Component'
          },
          {
            label: 'usestate',
            kind: CompletionItemKind.Snippet,
            insertText: 'const [${1:state}, set${1/(.*)/${1:/capitalize}/}] = useState<${2:type}>(${3:initialValue});',
            insertTextFormat: InsertTextFormat.Snippet,
            documentation: 'React useState Hook'
          }
        ];
        
        return snippets;
      }
    });
  }
}
```

---

## Publicação de Plugins

### 1. Estrutura do Pacote

```
my-plugin/
├── src/
│   └── index.ts          # Entry point
├── package.json
├── README.md
├── LICENSE
└── tsconfig.json
```

### 2. package.json

```json
{
  "name": "@deepforge/plugin-my-plugin",
  "version": "1.0.0",
  "description": "Meu plugin incrível",
  "main": "dist/index.js",
  "types": "dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "watch": "tsc --watch",
    "prepublishOnly": "npm run build"
  },
  "keywords": [
    "deepforge",
    "plugin",
    "my-plugin"
  ],
  "deepforge": {
    "displayName": "My Plugin",
    "categories": ["Formatters", "Other"],
    "icon": "icon.png",
    "engines": {
      "deepforge": "^1.0.0"
    }
  },
  "dependencies": {
    "@deepforge/plugin-api": "^1.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0"
  }
}
```

### 3. Publicar no NPM

```bash
# Build
npm run build

# Login no NPM
npm login

# Publicar
npm publish --access public
```

### 4. Instalar Plugin

```bash
# Via DeepForge UI
# Extensions → Install Extension → Search "my-plugin"

# Via CLI
deepforge plugin install @deepforge/plugin-my-plugin

# Via npm (development)
cd ~/.deepforge/plugins
npm install @deepforge/plugin-my-plugin
```

---

## Recursos Adicionais

- 📖 [Guia de Desenvolvimento de Plugins](guides/plugin-development.md)
- 🎓 [Tutoriais](guides/tutorials/)
- 💬 [Discord - Canal #plugin-dev](https://discord.gg/deepforge)
- 🔍 [Plugin Marketplace](https://deepforge.dev/plugins)

---

**Última atualização:** 2024-01-04  
**Versão:** 1.0.0
