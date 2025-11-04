/**
 * Tipos compartilhados entre todos os processos do DeepForge IDE
 */

// ============================================
// IPC Channels
// ============================================

export const IPC_CHANNELS = {
  // File operations
  FILE_READ: 'file:read',
  FILE_WRITE: 'file:write',
  FILE_DELETE: 'file:delete',
  FILE_EXISTS: 'file:exists',
  FILE_LIST: 'file:list',
  
  // Editor operations
  EDITOR_OPEN: 'editor:open',
  EDITOR_SAVE: 'editor:save',
  EDITOR_CLOSE: 'editor:close',
  
  // Terminal operations
  TERMINAL_CREATE: 'terminal:create',
  TERMINAL_WRITE: 'terminal:write',
  TERMINAL_RESIZE: 'terminal:resize',
  TERMINAL_CLOSE: 'terminal:close',
  
  // AI operations
  AI_CHAT: 'ai:chat',
  AI_GENERATE_CODE: 'ai:generateCode',
  AI_EXPLAIN_CODE: 'ai:explainCode',
  AI_REFACTOR: 'ai:refactor',
  
  // Window operations
  WINDOW_MINIMIZE: 'window:minimize',
  WINDOW_MAXIMIZE: 'window:maximize',
  WINDOW_CLOSE: 'window:close',
  WINDOW_FULLSCREEN: 'window:fullscreen',
} as const;

// ============================================
// File System Types
// ============================================

export interface FileInfo {
  path: string;
  name: string;
  size: number;
  isDirectory: boolean;
  isFile: boolean;
  extension?: string;
  modifiedTime: Date;
  createdTime: Date;
}

export interface FileReadOptions {
  encoding?: BufferEncoding;
  flag?: string;
}

export interface FileWriteOptions {
  encoding?: BufferEncoding;
  mode?: number;
  flag?: string;
}

// ============================================
// Editor Types
// ============================================

export interface EditorDocument {
  uri: string;
  fileName: string;
  languageId: string;
  version: number;
  isDirty: boolean;
  isClosed: boolean;
  content: string;
}

export interface EditorSelection {
  start: Position;
  end: Position;
  text: string;
}

export interface Position {
  line: number;
  character: number;
}

export interface Range {
  start: Position;
  end: Position;
}

// ============================================
// Terminal Types
// ============================================

export interface TerminalOptions {
  name?: string;
  cwd?: string;
  env?: Record<string, string>;
  shell?: string;
  shellArgs?: string[];
}

export interface TerminalInfo {
  id: string;
  name: string;
  processId: number;
  cwd: string;
}

// ============================================
// AI Types
// ============================================

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
}

export interface ChatRequest {
  message: string;
  conversationId?: string;
  context?: CodeContext;
}

export interface ChatResponse {
  message: string;
  conversationId: string;
  model: string;
  tokensUsed?: number;
}

export interface CodeContext {
  currentFile?: string;
  selectedCode?: string;
  language?: string;
  projectPath?: string;
  openFiles?: string[];
}

export interface CodeGenerationRequest {
  prompt: string;
  language: string;
  context?: CodeContext;
}

export interface CodeGenerationResponse {
  code: string;
  language: string;
  explanation?: string;
}

export interface CodeExplanationRequest {
  code: string;
  language: string;
}

export interface CodeExplanationResponse {
  explanation: string;
  suggestions?: string[];
}

export interface RefactoringRequest {
  code: string;
  instruction: string;
  language: string;
}

export interface RefactoringResponse {
  refactoredCode: string;
  changes: string[];
  explanation: string;
}

// ============================================
// Configuration Types
// ============================================

export interface AppConfig {
  theme: 'light' | 'dark' | 'auto';
  fontSize: number;
  fontFamily: string;
  tabSize: number;
  autoSave: boolean;
  autoSaveDelay: number;
  wordWrap: 'on' | 'off' | 'wordWrapColumn';
  minimap: boolean;
  lineNumbers: 'on' | 'off' | 'relative';
}

export interface AIConfig {
  provider: 'ollama' | 'vllm' | 'openai' | 'anthropic';
  ollamaHost: string;
  defaultModel: string;
  models: {
    chat: string;
    codeGeneration: string;
    codeExplanation: string;
    refactoring: string;
    embeddings: string;
  };
  contextWindow: number;
  maxTokens: number;
  temperature: number;
  streaming: boolean;
}

export interface WorkspaceConfig {
  rootPath: string;
  name: string;
  recentFiles: string[];
  openFiles: string[];
}

// ============================================
// Plugin Types
// ============================================

export interface PluginManifest {
  name: string;
  version: string;
  description: string;
  author: string;
  displayName?: string;
  icon?: string;
  main: string;
  engines: {
    deepforge: string;
    node?: string;
  };
  permissions: PluginPermission[];
  contributes?: PluginContributions;
}

export type PluginPermission =
  | 'filesystem:read'
  | 'filesystem:write'
  | 'terminal:execute'
  | 'network:fetch'
  | 'ai:access';

export interface PluginContributions {
  commands?: PluginCommand[];
  languages?: LanguageContribution[];
  themes?: ThemeContribution[];
}

export interface PluginCommand {
  command: string;
  title: string;
  category?: string;
  keybinding?: string;
}

export interface LanguageContribution {
  id: string;
  extensions: string[];
  aliases: string[];
  configuration?: string;
}

export interface ThemeContribution {
  id: string;
  label: string;
  type: 'dark' | 'light';
  path: string;
}

// ============================================
// Event Types
// ============================================

export interface AppEvent<T = any> {
  type: string;
  payload: T;
  timestamp: Date;
}

export type EventCallback<T = any> = (event: AppEvent<T>) => void;

// ============================================
// Error Types
// ============================================

export class DeepForgeError extends Error {
  constructor(
    message: string,
    public code: string,
    public details?: any
  ) {
    super(message);
    this.name = 'DeepForgeError';
  }
}

export class FileSystemError extends DeepForgeError {
  constructor(message: string, details?: any) {
    super(message, 'FILESYSTEM_ERROR', details);
    this.name = 'FileSystemError';
  }
}

export class AIError extends DeepForgeError {
  constructor(message: string, details?: any) {
    super(message, 'AI_ERROR', details);
    this.name = 'AIError';
  }
}

export class PluginError extends DeepForgeError {
  constructor(message: string, details?: any) {
    super(message, 'PLUGIN_ERROR', details);
    this.name = 'PluginError';
  }
}
