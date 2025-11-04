/**
 * DeepForge IDE - Main Process Entry Point
 * 
 * Este é o processo principal do Electron que gerencia:
 * - Criação e gerenciamento de janelas
 * - Comunicação IPC
 * - Integração com sistema operacional
 * - Lifecycle da aplicação
 */

import { app, BrowserWindow } from 'electron';
import { WindowManager } from './windows/window-manager';
import { IPCHandler } from './ipc/ipc-handler';
import { SecurityManager } from './security/security-manager';
import { LifecycleManager } from './lifecycle/lifecycle-manager';

// Desabilitar aceleração de GPU para evitar crashes em ambientes sem GPU
app.disableHardwareAcceleration();

class DeepForgeApp {
  private windowManager!: WindowManager;
  private ipcHandler!: IPCHandler;
  private securityManager!: SecurityManager;
  private lifecycleManager!: LifecycleManager;

  constructor() {
    this.initialize();
  }

  private initialize(): void {
    // Configurar lifecycle
    this.lifecycleManager = new LifecycleManager();
    this.lifecycleManager.setup();

    // Aguardar app estar pronto
    app.whenReady().then(() => this.onReady());

    // Eventos do app
    app.on('window-all-closed', () => this.onWindowAllClosed());
    app.on('activate', () => this.onActivate());
    app.on('before-quit', () => this.onBeforeQuit());
  }

  private async onReady(): Promise<void> {
    console.log('🚀 DeepForge IDE iniciando...');

    // Configurar segurança (após app estar pronto)
    this.securityManager = new SecurityManager();
    this.securityManager.setup();

    // Inicializar gerenciadores
    this.windowManager = new WindowManager();
    this.ipcHandler = new IPCHandler();
    
    // IPC handler está ativo e escutando eventos

    // Criar janela principal
    await this.windowManager.createMainWindow();

    console.log('✅ DeepForge IDE iniciado com sucesso!');
  }

  private onWindowAllClosed(): void {
    // No macOS, apps geralmente ficam ativos até Cmd + Q
    if (process.platform !== 'darwin') {
      app.quit();
    }
  }

  private onActivate(): void {
    // No macOS, recriar janela quando clicado no dock
    if (BrowserWindow.getAllWindows().length === 0) {
      this.windowManager.createMainWindow();
    }
  }

  private onBeforeQuit(): void {
    console.log('👋 DeepForge IDE encerrando...');
    this.lifecycleManager.cleanup();
  }
}

// Inicializar aplicação
new DeepForgeApp();

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});
