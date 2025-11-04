/**
 * Editor Store - Gerencia estado dos arquivos abertos
 */

import { create } from 'zustand';

export interface OpenFile {
  path: string;
  name: string;
  content: string;
  language: string;
  isDirty: boolean;
}

interface EditorState {
  openFiles: OpenFile[];
  activeFilePath: string | null;
  
  // Actions
  openFile: (file: OpenFile) => void;
  closeFile: (path: string) => void;
  setActiveFile: (path: string) => void;
  updateFileContent: (path: string, content: string) => void;
  saveFile: (path: string) => Promise<void>;
  getActiveFile: () => OpenFile | null;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  openFiles: [],
  activeFilePath: null,

  openFile: (file) => {
    const { openFiles } = get();
    const exists = openFiles.find((f) => f.path === file.path);
    
    if (!exists) {
      set({
        openFiles: [...openFiles, file],
        activeFilePath: file.path,
      });
    } else {
      set({ activeFilePath: file.path });
    }
  },

  closeFile: (path) => {
    const { openFiles, activeFilePath } = get();
    const newFiles = openFiles.filter((f) => f.path !== path);
    
    let newActivePath = activeFilePath;
    if (activeFilePath === path) {
      newActivePath = newFiles.length > 0 ? newFiles[0].path : null;
    }
    
    set({
      openFiles: newFiles,
      activeFilePath: newActivePath,
    });
  },

  setActiveFile: (path) => {
    set({ activeFilePath: path });
  },

  updateFileContent: (path, content) => {
    const { openFiles } = get();
    const newFiles = openFiles.map((f) =>
      f.path === path ? { ...f, content, isDirty: true } : f
    );
    set({ openFiles: newFiles });
  },

  saveFile: async (path) => {
    const { openFiles } = get();
    const file = openFiles.find((f) => f.path === path);
    
    if (file && window.deepforge) {
      try {
        await window.deepforge.file.write(path, file.content);
        const newFiles = openFiles.map((f) =>
          f.path === path ? { ...f, isDirty: false } : f
        );
        set({ openFiles: newFiles });
      } catch (error) {
        console.error('Error saving file:', error);
      }
    }
  },

  getActiveFile: () => {
    const { openFiles, activeFilePath } = get();
    return openFiles.find((f) => f.path === activeFilePath) || null;
  },
}));
