/**
 * Window Handler - Gerencia operações de janela
 */

import { BrowserWindow } from 'electron';

export class WindowHandler {
  private getMainWindow(): BrowserWindow | null {
    const windows = BrowserWindow.getAllWindows();
    return windows.length > 0 ? windows[0] : null;
  }

  async minimize(): Promise<void> {
    const window = this.getMainWindow();
    window?.minimize();
  }

  async toggleMaximize(): Promise<void> {
    const window = this.getMainWindow();
    if (window?.isMaximized()) {
      window.unmaximize();
    } else {
      window?.maximize();
    }
  }

  async close(): Promise<void> {
    const window = this.getMainWindow();
    window?.close();
  }

  async toggleFullscreen(): Promise<void> {
    const window = this.getMainWindow();
    const isFullscreen = window?.isFullScreen() ?? false;
    window?.setFullScreen(!isFullscreen);
  }
}
