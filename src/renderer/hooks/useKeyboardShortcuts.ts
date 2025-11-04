/**
 * Keyboard Shortcuts Hook
 */

import { useEffect } from 'react';
import { useUIStore } from '../stores/uiStore';
import { useEditorStore } from '../stores/editorStore';

export const useKeyboardShortcuts = () => {
  const { toggleTerminal, toggleChat } = useUIStore();
  const { saveFile, getActiveFile } = useEditorStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl/Cmd + S - Salvar arquivo
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        const activeFile = getActiveFile();
        if (activeFile) {
          saveFile(activeFile.path);
        }
      }

      // Ctrl/Cmd + ` - Toggle Terminal
      if ((e.ctrlKey || e.metaKey) && e.key === '`') {
        e.preventDefault();
        toggleTerminal();
      }

      // Ctrl/Cmd + Shift + I - Toggle Chat
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') {
        e.preventDefault();
        toggleChat();
      }

      // Ctrl/Cmd + B - Toggle Sidebar (futuro)
      if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
        e.preventDefault();
        // TODO: Implementar toggle sidebar
      }

      // Ctrl/Cmd + P - Quick Open (futuro)
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        // TODO: Implementar quick open
      }

      // Ctrl/Cmd + Shift + P - Command Palette (futuro)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') {
        e.preventDefault();
        // TODO: Implementar command palette
      }

      // Ctrl/Cmd + W - Fechar arquivo ativo
      if ((e.ctrlKey || e.metaKey) && e.key === 'w') {
        e.preventDefault();
        const activeFile = getActiveFile();
        if (activeFile) {
          // TODO: Implementar closeFile no hook
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [toggleTerminal, toggleChat, saveFile, getActiveFile]);
};
