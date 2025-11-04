/**
 * DeepForge IDE - Main App Component
 */

import React from 'react';
import { MonacoEditor } from './components/Editor/MonacoEditor';
import { EditorTabs } from './components/Editor/EditorTabs';
import { FileTree } from './components/FileExplorer/FileTree';
import { Terminal } from './components/Terminal/Terminal';
import { ChatPanel } from './components/Chat/ChatPanel';
import { useUIStore } from './stores/uiStore';
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts';

const App: React.FC = () => {
  const { showTerminal, showChat, toggleTerminal, toggleChat } = useUIStore();
  
  // Atalhos de teclado globais
  useKeyboardShortcuts();

  return (
    <div className="app">
      <header className="titlebar">
        <div className="titlebar-drag-region">
          <span className="app-title">DeepForge IDE</span>
        </div>
        <div className="titlebar-controls">
          <button 
            className="titlebar-button" 
            onClick={() => window.deepforge.window.minimize()}
            title="Minimizar"
          >
            −
          </button>
          <button 
            className="titlebar-button" 
            onClick={() => window.deepforge.window.maximize()}
            title="Maximizar"
          >
            □
          </button>
          <button 
            className="titlebar-button titlebar-close" 
            onClick={() => window.deepforge.window.close()}
            title="Fechar"
          >
            ×
          </button>
        </div>
      </header>

      <div className="main-container">
        <aside className="sidebar">
          <div className="sidebar-header">
            <h2>Explorador</h2>
          </div>
          <div className="sidebar-content">
            <FileTree />
          </div>
        </aside>

        <main className="editor-container">
          <div className="editor-main">
            <EditorTabs />
            <div className="editor-content">
              <MonacoEditor />
            </div>
          </div>
          {showTerminal && (
            <div className="terminal-panel">
              <Terminal />
            </div>
          )}
        </main>

        {showChat && (
          <aside className="panel-right">
            <ChatPanel />
          </aside>
        )}
      </div>

      <footer className="statusbar">
        <div className="statusbar-left">
          <span>DeepForge IDE v0.1.0-alpha</span>
          <button 
            className="statusbar-btn" 
            onClick={toggleTerminal}
            title="Toggle Terminal (Ctrl+`)"
          >
            {showTerminal ? '📟' : '⌨️'} Terminal
          </button>
        </div>
        <div className="statusbar-right">
          <button 
            className="statusbar-btn" 
            onClick={toggleChat}
            title="Toggle Chat (Ctrl+Shift+I)"
          >
            {showChat ? '💬' : '🤖'} Chat IA
          </button>
          <span>Pronto</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
