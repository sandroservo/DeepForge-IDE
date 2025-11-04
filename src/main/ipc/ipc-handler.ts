/**
 * IPC Handler - Gerencia comunicação entre processos
 */

import { ipcMain, IpcMainInvokeEvent } from 'electron';
import { IPC_CHANNELS } from '../../shared/types';
import { FileHandler } from './handlers/file-handler';
import { EditorHandler } from './handlers/editor-handler';
import { TerminalHandler } from './handlers/terminal-handler';
import { AIHandler } from './handlers/ai-handler';
import { WindowHandler } from './handlers/window-handler';

export class IPCHandler {
  private fileHandler: FileHandler;
  private editorHandler: EditorHandler;
  private terminalHandler: TerminalHandler;
  private aiHandler: AIHandler;
  private windowHandler: WindowHandler;

  constructor() {
    this.fileHandler = new FileHandler();
    this.editorHandler = new EditorHandler();
    this.terminalHandler = new TerminalHandler();
    this.aiHandler = new AIHandler();
    this.windowHandler = new WindowHandler();

    this.registerHandlers();
  }

  private registerHandlers(): void {
    // File operations
    ipcMain.handle(IPC_CHANNELS.FILE_READ, this.handleFileRead.bind(this));
    ipcMain.handle(IPC_CHANNELS.FILE_WRITE, this.handleFileWrite.bind(this));
    ipcMain.handle(IPC_CHANNELS.FILE_DELETE, this.handleFileDelete.bind(this));
    ipcMain.handle(IPC_CHANNELS.FILE_EXISTS, this.handleFileExists.bind(this));
    ipcMain.handle(IPC_CHANNELS.FILE_LIST, this.handleFileList.bind(this));
    ipcMain.handle('file:select-folder', this.handleSelectFolder.bind(this));
    ipcMain.handle('file:create', this.handleFileCreate.bind(this));
    ipcMain.handle('file:rename', this.handleFileRename.bind(this));

    // Editor operations
    ipcMain.handle(IPC_CHANNELS.EDITOR_OPEN, this.handleEditorOpen.bind(this));
    ipcMain.handle(IPC_CHANNELS.EDITOR_SAVE, this.handleEditorSave.bind(this));
    ipcMain.handle(IPC_CHANNELS.EDITOR_CLOSE, this.handleEditorClose.bind(this));

    // Terminal operations
    ipcMain.handle(IPC_CHANNELS.TERMINAL_CREATE, this.handleTerminalCreate.bind(this));
    ipcMain.handle(IPC_CHANNELS.TERMINAL_WRITE, this.handleTerminalWrite.bind(this));
    ipcMain.handle(IPC_CHANNELS.TERMINAL_RESIZE, this.handleTerminalResize.bind(this));
    ipcMain.handle(IPC_CHANNELS.TERMINAL_CLOSE, this.handleTerminalClose.bind(this));

    // AI operations
    ipcMain.handle(IPC_CHANNELS.AI_CHAT, this.handleAIChat.bind(this));
    ipcMain.handle(IPC_CHANNELS.AI_GENERATE_CODE, this.handleAIGenerateCode.bind(this));
    ipcMain.handle(IPC_CHANNELS.AI_EXPLAIN_CODE, this.handleAIExplainCode.bind(this));
    ipcMain.handle(IPC_CHANNELS.AI_REFACTOR, this.handleAIRefactor.bind(this));

    // Window operations
    ipcMain.handle(IPC_CHANNELS.WINDOW_MINIMIZE, this.handleWindowMinimize.bind(this));
    ipcMain.handle(IPC_CHANNELS.WINDOW_MAXIMIZE, this.handleWindowMaximize.bind(this));
    ipcMain.handle(IPC_CHANNELS.WINDOW_CLOSE, this.handleWindowClose.bind(this));
    ipcMain.handle(IPC_CHANNELS.WINDOW_FULLSCREEN, this.handleWindowFullscreen.bind(this));

    console.log('✅ IPC Handlers registrados');
  }

  // File handlers
  private async handleFileRead(_event: IpcMainInvokeEvent, filePath: string) {
    return this.fileHandler.read(filePath);
  }

  private async handleFileWrite(_event: IpcMainInvokeEvent, filePath: string, content: string) {
    return this.fileHandler.write(filePath, content);
  }

  private async handleFileDelete(_event: IpcMainInvokeEvent, filePath: string) {
    return this.fileHandler.delete(filePath);
  }

  private async handleFileExists(_event: IpcMainInvokeEvent, filePath: string) {
    return this.fileHandler.exists(filePath);
  }

  private async handleFileList(_event: IpcMainInvokeEvent, dirPath: string) {
    return this.fileHandler.list(dirPath);
  }

  private async handleSelectFolder(_event: IpcMainInvokeEvent) {
    return this.fileHandler.selectFolder();
  }

  private async handleFileCreate(_event: IpcMainInvokeEvent, filePath: string, isDirectory: boolean = false) {
    return this.fileHandler.create(filePath, isDirectory);
  }

  private async handleFileRename(_event: IpcMainInvokeEvent, oldPath: string, newPath: string) {
    return this.fileHandler.rename(oldPath, newPath);
  }

  // Editor handlers
  private async handleEditorOpen(_event: IpcMainInvokeEvent, filePath: string) {
    return this.editorHandler.open(filePath);
  }

  private async handleEditorSave(_event: IpcMainInvokeEvent, filePath: string, content: string) {
    return this.editorHandler.save(filePath, content);
  }

  private async handleEditorClose(_event: IpcMainInvokeEvent, filePath: string) {
    return this.editorHandler.close(filePath);
  }

  // Terminal handlers
  private async handleTerminalCreate(_event: IpcMainInvokeEvent, options: any) {
    return this.terminalHandler.create(options);
  }

  private async handleTerminalWrite(_event: IpcMainInvokeEvent, terminalId: string, data: string) {
    return this.terminalHandler.write(terminalId, data);
  }

  private async handleTerminalResize(_event: IpcMainInvokeEvent, terminalId: string, cols: number, rows: number) {
    return this.terminalHandler.resize(terminalId, cols, rows);
  }

  private async handleTerminalClose(_event: IpcMainInvokeEvent, terminalId: string) {
    return this.terminalHandler.close(terminalId);
  }

  // AI handlers
  private async handleAIChat(_event: IpcMainInvokeEvent, request: any) {
    return this.aiHandler.chat(request);
  }

  private async handleAIGenerateCode(_event: IpcMainInvokeEvent, request: any) {
    return this.aiHandler.generateCode(request);
  }

  private async handleAIExplainCode(_event: IpcMainInvokeEvent, request: any) {
    return this.aiHandler.explainCode(request);
  }

  private async handleAIRefactor(_event: IpcMainInvokeEvent, request: any) {
    return this.aiHandler.refactor(request);
  }

  // Window handlers
  private async handleWindowMinimize() {
    return this.windowHandler.minimize();
  }

  private async handleWindowMaximize() {
    return this.windowHandler.toggleMaximize();
  }

  private async handleWindowClose() {
    return this.windowHandler.close();
  }

  private async handleWindowFullscreen() {
    return this.windowHandler.toggleFullscreen();
  }
}
