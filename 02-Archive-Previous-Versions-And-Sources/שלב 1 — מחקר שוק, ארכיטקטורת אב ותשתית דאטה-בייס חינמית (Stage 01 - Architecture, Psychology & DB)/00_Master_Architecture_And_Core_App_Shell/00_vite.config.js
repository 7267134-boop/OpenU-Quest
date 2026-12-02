// 00_vite.config.js — Root Vite Bundler & Offline Asset Configuration
import { defineConfig } from 'vite';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    target: 'es2020',
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['dexie', '@supabase/supabase-js']
        }
      }
    }
  },
  server: {
    port: 5173,
    strictPort: true
  }
});
