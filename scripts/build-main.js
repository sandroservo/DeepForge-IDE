/**
 * Build script para Main Process
 */

const esbuild = require('esbuild');
const path = require('path');

const isDev = process.env.NODE_ENV === 'development';

esbuild.build({
  entryPoints: [path.join(__dirname, '../src/main/index.ts')],
  bundle: true,
  platform: 'node',
  target: 'node18',
  outfile: path.join(__dirname, '../dist/main/index.js'),
  external: ['electron'],
  sourcemap: isDev,
  minify: !isDev,
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production'),
  },
}).then(() => {
  console.log('✅ Main process built successfully');
}).catch((error) => {
  console.error('❌ Main process build failed:', error);
  process.exit(1);
});
