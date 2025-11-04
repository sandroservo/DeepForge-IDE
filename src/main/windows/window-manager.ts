/**
 * Window Manager - Gerencia janelas do Electron
 */

import { BrowserWindow, screen } from 'electron';
import path from 'path';

export class WindowManager {
  private mainWindow: BrowserWindow | null = null;
  private windows: Map<string, BrowserWindow> = new Map();

  /**
   * Cria a janela principal da aplicação
   */
  async createMainWindow(): Promise<BrowserWindow> {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;

    this.mainWindow = new BrowserWindow({
      width: Math.floor(width * 0.8),
      height: Math.floor(height * 0.8),
      minWidth: 1024,
      minHeight: 768,
      title: 'DeepForge IDE',
      backgroundColor: '#1e1e1e',
      show: false, // Mostrar apenas quando pronto
      webPreferences: {
        preload: path.join(__dirname, '../preload/index.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        webSecurity: true,
      },
    });

    // Carregar aplicação
    if (process.env.NODE_ENV === 'development') {
      // Modo desenvolvimento - Vite dev server
      await this.mainWindow.loadURL('http://localhost:5173');
      this.mainWindow.webContents.openDevTools();
    } else {
      // Modo produção - arquivos buildados
      await this.mainWindow.loadFile(
        path.join(__dirname, '../renderer/index.html')
      );
    }

    // Mostrar janela quando pronta
    this.mainWindow.once('ready-to-show', () => {
      this.mainWindow?.show();
      this.mainWindow?.focus();
    });

    // Cleanup quando fechada
    this.mainWindow.on('closed', () => {
      this.mainWindow = null;
    });

    this.windows.set('main', this.mainWindow);

    return this.mainWindow;
  }

  /**
   * Obtém a janela principal
   */
  getMainWindow(): BrowserWindow | null {
    return this.mainWindow;
  }

  /**
   * Obtém uma janela pelo ID
   */
  getWindow(id: string): BrowserWindow | undefined {
    return this.windows.get(id);
  }

  /**
   * Fecha todas as janelas
   */
  closeAll(): void {
    this.windows.forEach((window) => {
      if (!window.isDestroyed()) {
        window.close();
      }
    });
    this.windows.clear();
  }

  /**
   * Minimiza a janela principal
   */
  minimize(): void {
    this.mainWindow?.minimize();
  }

  /**
   * Maximiza/restaura a janela principal
   */
  toggleMaximize(): void {
    if (this.mainWindow?.isMaximized()) {
      this.mainWindow.unmaximize();
    } else {
      this.mainWindow?.maximize();
    }
  }

  /**
   * Alterna fullscreen
   */
  toggleFullscreen(): void {
    const isFullscreen = this.mainWindow?.isFullScreen() ?? false;
    this.mainWindow?.setFullScreen(!isFullscreen);
  }
}
