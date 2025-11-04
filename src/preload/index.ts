/**
 * Preload Script - Ponte segura entre Renderer e Main Process
 * 
 * Este script expõe APIs seguras para o Renderer Process através do contextBridge.
 * Garante que o Renderer não tenha acesso direto ao Node.js ou Electron.
 */

import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';
import { IPC_CHANNELS } from '../shared/types';

// API exposta para o Renderer
const api = {
  // ============================================
  // File Operations
  // ============================================
  file: {
    read: (filePath: string) => ipcRenderer.invoke(IPC_CHANNELS.FILE_READ, filePath),
    write: (filePath: string, content: string) => 
      ipcRenderer.invoke(IPC_CHANNELS.FILE_WRITE, filePath, content),
    delete: (filePath: string) => ipcRenderer.invoke(IPC_CHANNELS.FILE_DELETE, filePath),
    exists: (filePath: string) => ipcRenderer.invoke(IPC_CHANNELS.FILE_EXISTS, filePath),
    list: (dirPath: string) => ipcRenderer.invoke(IPC_CHANNELS.FILE_LIST, dirPath),
    selectFolder: () => ipcRenderer.invoke('file:select-folder'),
    create: (filePath: string, isDirectory: boolean = false) => 
      ipcRenderer.invoke('file:create', filePath, isDirectory),
    rename: (oldPath: string, newPath: string) => 
      ipcRenderer.invoke('file:rename', oldPath, newPath),
  },

  // ============================================
  // Editor Operations
  // ============================================
  editor: {
    open: (filePath: string) => ipcRenderer.invoke(IPC_CHANNELS.EDITOR_OPEN, filePath),
    save: (filePath: string, content: string) => 
      ipcRenderer.invoke(IPC_CHANNELS.EDITOR_SAVE, filePath, content),
    close: (filePath: string) => ipcRenderer.invoke(IPC_CHANNELS.EDITOR_CLOSE, filePath),
  },

  // ============================================
  // Terminal Operations
  // ============================================
  terminal: {
    create: (options: any) => ipcRenderer.invoke(IPC_CHANNELS.TERMINAL_CREATE, options),
    write: (terminalId: string, data: string) => 
      ipcRenderer.invoke(IPC_CHANNELS.TERMINAL_WRITE, terminalId, data),
    resize: (terminalId: string, cols: number, rows: number) => 
      ipcRenderer.invoke(IPC_CHANNELS.TERMINAL_RESIZE, terminalId, cols, rows),
    close: (terminalId: string) => ipcRenderer.invoke(IPC_CHANNELS.TERMINAL_CLOSE, terminalId),
    
    // Event listeners
    onData: (terminalId: string, callback: (data: string) => void) => {
      const listener = (_event: IpcRendererEvent, id: string, data: string) => {
        if (id === terminalId) callback(data);
      };
      ipcRenderer.on('terminal:data', listener);
      return () => ipcRenderer.removeListener('terminal:data', listener);
    },
  },

  // ============================================
  // AI Operations
  // ============================================
  ai: {
    chat: (request: any) => ipcRenderer.invoke(IPC_CHANNELS.AI_CHAT, request),
    generateCode: (request: any) => ipcRenderer.invoke(IPC_CHANNELS.AI_GENERATE_CODE, request),
    explainCode: (request: any) => ipcRenderer.invoke(IPC_CHANNELS.AI_EXPLAIN_CODE, request),
    refactor: (request: any) => ipcRenderer.invoke(IPC_CHANNELS.AI_REFACTOR, request),
    
    // Event listeners para streaming
    onResponse: (callback: (data: any) => void) => {
      ipcRenderer.on('ai:response', (_event, data) => callback(data));
      return () => ipcRenderer.removeAllListeners('ai:response');
    },
    onStreaming: (callback: (chunk: string) => void) => {
      ipcRenderer.on('ai:streaming', (_event, chunk) => callback(chunk));
      return () => ipcRenderer.removeAllListeners('ai:streaming');
    },
  },

  // ============================================
  // Window Operations
  // ============================================
  window: {
    minimize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW_MINIMIZE),
    maximize: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW_MAXIMIZE),
    close: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW_CLOSE),
    fullscreen: () => ipcRenderer.invoke(IPC_CHANNELS.WINDOW_FULLSCREEN),
  },

  // ============================================
  // System Info
  // ============================================
  system: {
    platform: process.platform,
    version: process.versions,
  },
};

// Expor API para o Renderer através do contextBridge
contextBridge.exposeInMainWorld('deepforge', api);

// Type definitions para o Renderer
export type DeepForgeAPI = typeof api;

// Declaração global para TypeScript
declare global {
  interface Window {
    deepforge: DeepForgeAPI;
  }
}
