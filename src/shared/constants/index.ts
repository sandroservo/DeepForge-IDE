/**
 * Constantes compartilhadas do DeepForge IDE
 */

export const APP_NAME = 'DeepForge IDE';
export const APP_VERSION = '0.1.0-alpha';
export const APP_AUTHOR = 'DeepForge IDE Contributors';

// ============================================
// Paths
// ============================================

export const PATHS = {
  USER_DATA: '.deepforge',
  PLUGINS: 'plugins',
  THEMES: 'themes',
  WORKSPACES: 'workspaces',
  CACHE: 'cache',
  LOGS: 'logs',
  MODELS: 'models',
} as const;

// ============================================
// Defaults
// ============================================

export const DEFAULT_CONFIG = {
  THEME: 'dark' as const,
  FONT_SIZE: 14,
  FONT_FAMILY: 'Fira Code, Consolas, monospace',
  TAB_SIZE: 2,
  AUTO_SAVE: true,
  AUTO_SAVE_DELAY: 1000,
  WORD_WRAP: 'on' as const,
  MINIMAP: true,
  LINE_NUMBERS: 'on' as const,
};

export const DEFAULT_AI_CONFIG = {
  PROVIDER: 'ollama' as const,
  OLLAMA_HOST: 'http://localhost:11434',
  DEFAULT_MODEL: 'llama3:8b',
  CONTEXT_WINDOW: 4096,
  MAX_TOKENS: 2048,
  TEMPERATURE: 0.7,
  STREAMING: true,
};

// ============================================
// Limits
// ============================================

export const LIMITS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_FILES_OPEN: 50,
  MAX_TERMINALS: 10,
  MAX_CHAT_HISTORY: 100,
  MAX_RECENT_FILES: 20,
  MAX_PLUGIN_SIZE: 50 * 1024 * 1024, // 50MB
} as const;

// ============================================
// Timeouts
// ============================================

export const TIMEOUTS = {
  AI_REQUEST: 300000, // 5 minutes
  FILE_OPERATION: 30000, // 30 seconds
  TERMINAL_COMMAND: 60000, // 1 minute
  PLUGIN_ACTIVATION: 10000, // 10 seconds
} as const;

// ============================================
// Supported Languages
// ============================================

export const SUPPORTED_LANGUAGES = [
  'javascript',
  'typescript',
  'python',
  'java',
  'csharp',
  'cpp',
  'c',
  'go',
  'rust',
  'php',
  'ruby',
  'swift',
  'kotlin',
  'scala',
  'html',
  'css',
  'scss',
  'json',
  'yaml',
  'markdown',
  'sql',
  'shell',
] as const;

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number];

// ============================================
// AI Models
// ============================================

export const AI_MODELS = {
  CHAT: {
    LLAMA3_8B: 'llama3:8b',
    LLAMA3_70B: 'llama3:70b',
    MISTRAL_7B: 'mistral:7b',
  },
  CODE: {
    STARCODER_15B: 'starcoder:15b',
    DEEPSEEK_CODER_6B: 'deepseek-coder:6.7b',
    DEEPSEEK_CODER_33B: 'deepseek-coder:33b',
    CODEGEMMA_7B: 'codegemma:7b',
  },
  EMBEDDINGS: {
    NOMIC: 'nomic-embed-text',
    ALL_MINILM: 'all-minilm-l6-v2',
  },
} as const;

// ============================================
// Keybindings
// ============================================

export const DEFAULT_KEYBINDINGS = {
  // File operations
  NEW_FILE: 'Ctrl+N',
  OPEN_FILE: 'Ctrl+O',
  SAVE_FILE: 'Ctrl+S',
  SAVE_ALL: 'Ctrl+Shift+S',
  CLOSE_FILE: 'Ctrl+W',
  
  // Editor operations
  FIND: 'Ctrl+F',
  REPLACE: 'Ctrl+H',
  GO_TO_LINE: 'Ctrl+G',
  COMMAND_PALETTE: 'Ctrl+Shift+P',
  QUICK_OPEN: 'Ctrl+P',
  
  // Terminal
  TOGGLE_TERMINAL: 'Ctrl+`',
  NEW_TERMINAL: 'Ctrl+Shift+`',
  
  // AI operations
  CHAT_AI: 'Ctrl+Shift+I',
  EXPLAIN_CODE: 'Ctrl+E',
  REFACTOR_CODE: 'Ctrl+R',
  GENERATE_TESTS: 'Ctrl+Shift+T',
  
  // View
  TOGGLE_SIDEBAR: 'Ctrl+B',
  TOGGLE_PANEL: 'Ctrl+J',
  ZOOM_IN: 'Ctrl+=',
  ZOOM_OUT: 'Ctrl+-',
  ZOOM_RESET: 'Ctrl+0',
} as const;

// ============================================
// Events
// ============================================

export const EVENTS = {
  // File events
  FILE_OPENED: 'file:opened',
  FILE_SAVED: 'file:saved',
  FILE_CLOSED: 'file:closed',
  FILE_CHANGED: 'file:changed',
  
  // Editor events
  EDITOR_SELECTION_CHANGED: 'editor:selectionChanged',
  EDITOR_CONTENT_CHANGED: 'editor:contentChanged',
  EDITOR_FOCUS_CHANGED: 'editor:focusChanged',
  
  // Terminal events
  TERMINAL_DATA: 'terminal:data',
  TERMINAL_EXIT: 'terminal:exit',
  
  // AI events
  AI_RESPONSE: 'ai:response',
  AI_ERROR: 'ai:error',
  AI_STREAMING: 'ai:streaming',
  
  // App events
  APP_READY: 'app:ready',
  APP_QUIT: 'app:quit',
  THEME_CHANGED: 'theme:changed',
  CONFIG_CHANGED: 'config:changed',
} as const;

// ============================================
// Status Codes
// ============================================

export const STATUS_CODES = {
  SUCCESS: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} as const;
