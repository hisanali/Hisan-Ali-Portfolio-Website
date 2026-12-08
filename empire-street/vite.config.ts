import { defineConfig } from 'vite';
import { shopTypefaces } from './scripts/shop-typefaces.mjs';

// Relative base so the build runs from any sub-path, a file:// wrapper or a Capacitor shell.
export default defineConfig({
  base: './',
  plugins: [shopTypefaces()],
  build: { target: 'es2020', chunkSizeWarningLimit: 900 },
  server: { port: 5183, proxy: { '/api/empire/rooms': { target: 'http://127.0.0.1:8794', ws: true } } },
  preview: { port: 5183 },
});
