/**
 * UI Store - Gerencia estado da interface
 */

import { create } from 'zustand';

interface UIState {
  showTerminal: boolean;
  showChat: boolean;
  sidebarWidth: number;
  chatWidth: number;
  
  // Actions
  toggleTerminal: () => void;
  toggleChat: () => void;
  setSidebarWidth: (width: number) => void;
  setChatWidth: (width: number) => void;
}

export const useUIStore = create<UIState>((set) => ({
  showTerminal: false,
  showChat: true,
  sidebarWidth: 250,
  chatWidth: 300,

  toggleTerminal: () => set((state) => ({ showTerminal: !state.showTerminal })),
  toggleChat: () => set((state) => ({ showChat: !state.showChat })),
  setSidebarWidth: (width) => set({ sidebarWidth: width }),
  setChatWidth: (width) => set({ chatWidth: width }),
}));
