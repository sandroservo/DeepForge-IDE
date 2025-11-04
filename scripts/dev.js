/**
 * Development script - Inicia Vite e Electron
 */

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Garantir que dist existe
const distDir = path.join(__dirname, '../dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

console.log('🚀 Starting DeepForge IDE in development mode...\n');

// Definir NODE_ENV
process.env.NODE_ENV = 'development';

// 1. Build Main e Preload
console.log('📦 Building Main and Preload...');
const buildMain = spawn('node', [path.join(__dirname, 'build-main.js')], {
  stdio: 'inherit',
  env: { ...process.env, NODE_ENV: 'development' },
});

buildMain.on('close', (code) => {
  if (code !== 0) {
    console.error('❌ Main build failed');
    process.exit(1);
  }

  const buildPreload = spawn('node', [path.join(__dirname, 'build-preload.js')], {
    stdio: 'inherit',
    env: { ...process.env, NODE_ENV: 'development' },
  });

  buildPreload.on('close', (code) => {
    if (code !== 0) {
      console.error('❌ Preload build failed');
      process.exit(1);
    }

    // 2. Iniciar Vite dev server
    console.log('\n🎨 Starting Vite dev server...');
    const vite = spawn('npm', ['run', 'vite'], {
      stdio: 'inherit',
      shell: true,
    });

    // Aguardar Vite iniciar
    setTimeout(() => {
      // 3. Iniciar Electron
      console.log('\n⚡ Starting Electron...');
      const electron = spawn('electron', ['.'], {
        stdio: 'inherit',
        shell: true,
        env: { ...process.env, NODE_ENV: 'development' },
      });

      electron.on('close', () => {
        console.log('\n👋 Electron closed');
        vite.kill();
        process.exit(0);
      });
    }, 3000);
  });
});

// Handle Ctrl+C
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down...');
  process.exit(0);
});
