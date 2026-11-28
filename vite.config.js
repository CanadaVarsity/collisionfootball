import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Three static pages: the landing page (/), the compiler app (/app/) and the
// printable clinic handout (/handout/). `base: './'` keeps the build portable
// to any static host or sub-path.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        landing: resolve(import.meta.dirname, 'index.html'),
        app: resolve(import.meta.dirname, 'app/index.html'),
        handout: resolve(import.meta.dirname, 'handout/index.html'),
      },
    },
  },
});
