import { defineConfig } from 'vite';

// Relative base so the build runs from any sub-path, a file:// wrapper or a Capacitor shell.
export default defineConfig({
  base: './',
  build: { target: 'es2020', chunkSizeWarningLimit: 900 },
  server: { port: 5183 },
  preview: { port: 5183 },
});
