/**
 * Monaco Editor Component
 */

import React from 'react';
import Editor from '@monaco-editor/react';
import { useEditorStore } from '../../stores/editorStore';

export const MonacoEditor: React.FC = () => {
  const { getActiveFile, updateFileContent, saveFile } = useEditorStore();
  const activeFile = getActiveFile();

  const handleChange = (value: string | undefined) => {
    if (activeFile && value !== undefined) {
      updateFileContent(activeFile.path, value);
    }
  };

  const handleSave = () => {
    if (activeFile) {
      saveFile(activeFile.path);
    }
  };

  // Keyboard shortcut for save
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeFile]);

  if (!activeFile) {
    return (
      <div className="welcome-screen">
        <h1>🧠 Bem-vindo ao DeepForge IDE</h1>
        <p>Uma IDE open-source com IA local e gratuita</p>
        
        <div className="welcome-info">
          <h3>Recursos Principais:</h3>
          <ul>
            <li>✅ Editor Monaco (VS Code)</li>
            <li>✅ Terminal Integrado</li>
            <li>✅ Chat com IA Local (Ollama)</li>
            <li>✅ Geração de Código</li>
            <li>✅ 100% Gratuito e Privado</li>
          </ul>
        </div>

        <div className="welcome-shortcuts">
          <h3>Atalhos Rápidos:</h3>
          <div className="shortcut-grid">
            <div className="shortcut">
              <kbd>Ctrl</kbd> + <kbd>O</kbd>
              <span>Abrir Arquivo</span>
            </div>
            <div className="shortcut">
              <kbd>Ctrl</kbd> + <kbd>S</kbd>
              <span>Salvar</span>
            </div>
            <div className="shortcut">
              <kbd>Ctrl</kbd> + <kbd>`</kbd>
              <span>Terminal</span>
            </div>
            <div className="shortcut">
              <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>I</kbd>
              <span>Chat IA</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Editor
      height="100%"
      language={activeFile.language}
      value={activeFile.content}
      onChange={handleChange}
      theme="vs-dark"
      options={{
        fontSize: 14,
        fontFamily: 'Fira Code, Consolas, monospace',
        minimap: { enabled: true },
        lineNumbers: 'on',
        scrollBeyondLastLine: false,
        automaticLayout: true,
        tabSize: 2,
        insertSpaces: true,
        wordWrap: 'on',
        formatOnPaste: true,
        formatOnType: true,
        suggestOnTriggerCharacters: true,
        quickSuggestions: true,
        folding: true,
        foldingStrategy: 'indentation',
        showFoldingControls: 'always',
        matchBrackets: 'always',
        autoClosingBrackets: 'always',
        autoClosingQuotes: 'always',
      }}
    />
  );
};
