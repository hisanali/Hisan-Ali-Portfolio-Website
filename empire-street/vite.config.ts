import { defineConfig } from 'vite';
import { shopTypefaces } from './scripts/shop-typefaces.mjs';

// Relative base so the build runs from any sub-path, a file:// wrapper or a Capacitor shell.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [shopTypefaces()],
  // `single` keeps every part in one script, for the file that runs from disk.
  build: { target: 'es2020', chunkSizeWarningLimit: 900, cssCodeSplit: mode !== 'single', rollupOptions: { output: { inlineDynamicImports: mode === 'single' } } },
  // The room server's own files change while people play; they are none of this page's business.
  server: { port: 5183, watch: { ignored: ['**/.wrangler/**'] }, proxy: { '/api/empire': { target: 'http://127.0.0.1:8794', ws: true } } },
  preview: { port: 5183 },
}));
