import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// relative base so the build works from a GitHub Pages subfolder
export default defineConfig({
  base: './',
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: {
        demo: resolve(__dirname, 'index.html'),
        viewer: resolve(__dirname, 'viewer.html'),
      },
    },
  },
});
