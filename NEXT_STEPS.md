# 🚀 Próximos Passos - DeepForge IDE

## Status Atual

✅ **Estrutura completa criada**  
✅ **Dependências instaladas**  
✅ **Build scripts configurados**  
⏳ **Pronto para implementação**

---

## 🎯 Passo 1: Testar a Aplicação

### Executar em Modo Desenvolvimento

```bash
npm run dev
```

**O que deve acontecer:**
1. ✅ Build do Main Process (esbuild)
2. ✅ Build do Preload Script (esbuild)
3. ✅ Vite dev server inicia (porta 5173)
4. ✅ Janela Electron abre
5. ✅ UI renderiza com welcome screen

**Se houver erro:**
- Verifique os logs no console
- Veja troubleshooting em [INSTALL.md](INSTALL.md)

---

## 🎯 Passo 2: Integrar Monaco Editor

### 2.1. Instalar Dependências

```bash
npm install @monaco-editor/react
```

### 2.2. Criar Componente Editor

Criar arquivo: `src/renderer/components/Editor/MonacoEditor.tsx`

```typescript
import React, { useRef } from 'react';
import Editor from '@monaco-editor/react';

interface MonacoEditorProps {
  value: string;
  language: string;
  onChange?: (value: string | undefined) => void;
}

export const MonacoEditor: React.FC<MonacoEditorProps> = ({
  value,
  language,
  onChange,
}) => {
  return (
    <Editor
      height="100%"
      language={language}
      value={value}
      onChange={onChange}
      theme="vs-dark"
      options={{
        fontSize: 14,
        fontFamily: 'Fira Code, Consolas, monospace',
        minimap: { enabled: true },
        lineNumbers: 'on',
        scrollBeyondLastLine: false,
        automaticLayout: true,
      }}
    />
  );
};
```

### 2.3. Integrar no App

Editar `src/renderer/App.tsx`:

```typescript
import { MonacoEditor } from './components/Editor/MonacoEditor';

// Substituir .editor-content por:
<div className="editor-content">
  <MonacoEditor
    value="// Bem-vindo ao DeepForge IDE\nconsole.log('Hello World!');"
    language="typescript"
    onChange={(value) => console.log('Changed:', value)}
  />
</div>
```

---

## 🎯 Passo 3: Implementar File Explorer

### 3.1. Criar Componente FileTree

Criar arquivo: `src/renderer/components/FileExplorer/FileTree.tsx`

```typescript
import React, { useState, useEffect } from 'react';

interface FileNode {
  name: string;
  path: string;
  isDirectory: boolean;
  children?: FileNode[];
}

export const FileTree: React.FC = () => {
  const [files, setFiles] = useState<FileNode[]>([]);
  const [selectedPath, setSelectedPath] = useState<string>('');

  const openFolder = async () => {
    // TODO: Implementar dialog para selecionar pasta
    const path = '/home/user/projects'; // Exemplo
    const fileList = await window.deepforge.file.list(path);
    setFiles(fileList);
  };

  const openFile = async (path: string) => {
    const content = await window.deepforge.file.read(path);
    setSelectedPath(path);
    // TODO: Passar conteúdo para o editor
  };

  return (
    <div className="file-tree">
      <button onClick={openFolder}>Abrir Pasta</button>
      {files.map((file) => (
        <div
          key={file.path}
          onClick={() => !file.isDirectory && openFile(file.path)}
          className={file.isDirectory ? 'directory' : 'file'}
        >
          {file.isDirectory ? '📁' : '📄'} {file.name}
        </div>
      ))}
    </div>
  );
};
```

### 3.2. Adicionar ao Sidebar

Editar `src/renderer/App.tsx`:

```typescript
import { FileTree } from './components/FileExplorer/FileTree';

// Substituir .sidebar-content por:
<div className="sidebar-content">
  <FileTree />
</div>
```

---

## 🎯 Passo 4: Implementar Terminal

### 4.1. Instalar node-pty

```bash
npm install node-pty
npm install --save-dev @types/node-pty
```

### 4.2. Implementar Terminal Handler

Editar `src/main/ipc/handlers/terminal-handler.ts`:

```typescript
import * as pty from 'node-pty';
import { TerminalOptions, TerminalInfo } from '../../../shared/types';

export class TerminalHandler {
  private terminals = new Map<string, pty.IPty>();

  async create(options: TerminalOptions): Promise<TerminalInfo> {
    const shell = process.platform === 'win32' ? 'powershell.exe' : 'bash';
    
    const terminal = pty.spawn(shell, [], {
      name: 'xterm-color',
      cols: 80,
      rows: 30,
      cwd: options.cwd || process.env.HOME,
      env: { ...process.env, ...options.env },
    });

    const id = `terminal-${Date.now()}`;
    this.terminals.set(id, terminal);

    // Enviar dados para o renderer
    terminal.onData((data) => {
      // TODO: Enviar via IPC
      console.log('Terminal data:', data);
    });

    return {
      id,
      name: options.name || 'Terminal',
      processId: terminal.pid,
      cwd: options.cwd || process.env.HOME || '',
    };
  }

  async write(terminalId: string, data: string): Promise<void> {
    const terminal = this.terminals.get(terminalId);
    if (terminal) {
      terminal.write(data);
    }
  }

  async resize(terminalId: string, cols: number, rows: number): Promise<void> {
    const terminal = this.terminals.get(terminalId);
    if (terminal) {
      terminal.resize(cols, rows);
    }
  }

  async close(terminalId: string): Promise<void> {
    const terminal = this.terminals.get(terminalId);
    if (terminal) {
      terminal.kill();
      this.terminals.delete(terminalId);
    }
  }
}
```

### 4.3. Criar Componente Terminal

Criar arquivo: `src/renderer/components/Terminal/Terminal.tsx`

```typescript
import React, { useEffect, useRef } from 'react';

export const Terminal: React.FC = () => {
  const terminalRef = useRef<HTMLDivElement>(null);
  const [terminalId, setTerminalId] = React.useState<string>('');

  useEffect(() => {
    // Criar terminal
    window.deepforge.terminal.create({ cwd: process.cwd() })
      .then((info) => setTerminalId(info.id));

    // Escutar dados
    const unsubscribe = window.deepforge.terminal.onData(
      terminalId,
      (data) => {
        if (terminalRef.current) {
          terminalRef.current.textContent += data;
        }
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <div className="terminal-container">
      <div ref={terminalRef} className="terminal-output" />
    </div>
  );
};
```

---

## 🎯 Passo 5: Conectar com Ollama

### 5.1. Criar Serviço Ollama

Criar arquivo: `src/main/services/ollama.service.ts`

```typescript
export class OllamaService {
  private baseUrl = 'http://localhost:11434';

  async chat(model: string, messages: any[]) {
    const response = await fetch(`${this.baseUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages,
        stream: true,
      }),
    });

    return response.body;
  }

  async generateCode(prompt: string, language: string) {
    const systemPrompt = `You are a code generator. Generate ${language} code based on the prompt.`;
    
    return this.chat('starcoder:15b', [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: prompt },
    ]);
  }

  async listModels() {
    const response = await fetch(`${this.baseUrl}/api/tags`);
    return response.json();
  }
}
```

### 5.2. Integrar no AI Handler

Editar `src/main/ipc/handlers/ai-handler.ts`:

```typescript
import { OllamaService } from '../../services/ollama.service';

export class AIHandler {
  private ollama = new OllamaService();

  async chat(request: ChatRequest): Promise<ChatResponse> {
    const stream = await this.ollama.chat('llama3:8b', [
      { role: 'user', content: request.message },
    ]);

    // Processar stream
    let fullResponse = '';
    const reader = stream?.getReader();
    
    while (reader) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = new TextDecoder().decode(value);
      fullResponse += chunk;
    }

    return {
      message: fullResponse,
      conversationId: request.conversationId || `conv-${Date.now()}`,
      model: 'llama3:8b',
    };
  }
}
```

---

## 🎯 Passo 6: Testar Integração

### 6.1. Verificar Ollama

```bash
# Verificar se Ollama está rodando
ollama list

# Se não estiver, iniciar
ollama serve

# Baixar modelo (se necessário)
ollama pull llama3:8b
```

### 6.2. Testar Chat

No componente Chat, adicionar:

```typescript
const sendMessage = async () => {
  const response = await window.deepforge.ai.chat({
    message: 'Hello, how are you?',
  });
  console.log('AI Response:', response);
};
```

---

## 🎯 Passo 7: Adicionar State Management

### 7.1. Criar Store com Zustand

Criar arquivo: `src/renderer/stores/editorStore.ts`

```typescript
import { create } from 'zustand';

interface EditorState {
  openFiles: Map<string, string>;
  activeFile: string | null;
  openFile: (path: string, content: string) => void;
  closeFile: (path: string) => void;
  setActiveFile: (path: string) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  openFiles: new Map(),
  activeFile: null,
  
  openFile: (path, content) =>
    set((state) => {
      const newFiles = new Map(state.openFiles);
      newFiles.set(path, content);
      return { openFiles: newFiles, activeFile: path };
    }),
    
  closeFile: (path) =>
    set((state) => {
      const newFiles = new Map(state.openFiles);
      newFiles.delete(path);
      return { openFiles: newFiles };
    }),
    
  setActiveFile: (path) =>
    set({ activeFile: path }),
}));
```

---

## 📋 Checklist de Implementação

### Fase 1: Core Features
- [ ] Monaco Editor integrado
- [ ] File Explorer funcional
- [ ] Abrir/Salvar arquivos
- [ ] Tabs de arquivos
- [ ] Terminal integrado

### Fase 2: AI Features
- [ ] Chat com Ollama
- [ ] Code generation
- [ ] Code explanation
- [ ] Refactoring

### Fase 3: Advanced Features
- [ ] Git integration
- [ ] Settings/Preferences
- [ ] Plugin system
- [ ] Themes

### Fase 4: Polish
- [ ] Testes automatizados
- [ ] Performance optimization
- [ ] Documentação de usuário
- [ ] CI/CD pipeline

---

## 📚 Recursos Úteis

### Documentação
- [Electron Docs](https://www.electronjs.org/docs/latest/)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [Ollama API](https://github.com/ollama/ollama/blob/main/docs/api.md)
- [Zustand](https://github.com/pmndrs/zustand)

### Exemplos
- [VS Code Source](https://github.com/microsoft/vscode)
- [Electron React Boilerplate](https://github.com/electron-react-boilerplate/electron-react-boilerplate)

---

## 🆘 Precisa de Ajuda?

- 📖 Veja [DEVELOPMENT.md](DEVELOPMENT.md)
- 💬 Discord: https://discord.gg/deepforge
- 🐛 Issues: https://github.com/deepforge/deepforge-ide/issues

---

**Boa sorte no desenvolvimento! 🚀**
