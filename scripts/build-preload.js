/**
 * Build script para Preload Script
 */

const esbuild = require('esbuild');
const path = require('path');

const isDev = process.env.NODE_ENV === 'development';

esbuild.build({
  entryPoints: [path.join(__dirname, '../src/preload/index.ts')],
  bundle: true,
  platform: 'node',
  target: 'node18',
  outfile: path.join(__dirname, '../dist/preload/index.js'),
  external: ['electron'],
  sourcemap: isDev,
  minify: !isDev,
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production'),
  },
}).then(() => {
  console.log('✅ Preload script built successfully');
}).catch((error) => {
  console.error('❌ Preload script build failed:', error);
  process.exit(1);
});
