/**
 * Workspace Store - Gerencia workspace e arquivos
 */

import { create } from 'zustand';

export interface FileNode {
  name: string;
  path: string;
  isDirectory: boolean;
  children?: FileNode[];
  isExpanded?: boolean;
}

interface WorkspaceState {
  rootPath: string | null;
  files: FileNode[];
  expandedFolders: Set<string>;
  
  // Actions
  setRootPath: (path: string) => void;
  loadFiles: (path: string) => Promise<void>;
  toggleFolder: (path: string) => void;
  isExpanded: (path: string) => boolean;
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  rootPath: null,
  files: [],
  expandedFolders: new Set(),

  setRootPath: (path) => {
    set({ rootPath: path });
    get().loadFiles(path);
  },

  loadFiles: async (path) => {
    if (!window.deepforge) return;
    
    try {
      const fileList = await window.deepforge.file.list(path);
      
      const nodes: FileNode[] = fileList.map((file: any) => ({
        name: file.name,
        path: file.path,
        isDirectory: file.isDirectory,
        children: file.isDirectory ? [] : undefined,
        isExpanded: false,
      }));
      
      set({ files: nodes });
    } catch (error) {
      console.error('Error loading files:', error);
    }
  },

  toggleFolder: (path) => {
    const { expandedFolders } = get();
    const newExpanded = new Set(expandedFolders);
    
    if (newExpanded.has(path)) {
      newExpanded.delete(path);
    } else {
      newExpanded.add(path);
    }
    
    set({ expandedFolders: newExpanded });
  },

  isExpanded: (path) => {
    return get().expandedFolders.has(path);
  },
}));
