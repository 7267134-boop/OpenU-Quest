import { defineConfig } from 'vite';
import { resolve } from 'path';

/**
 * OpenU Quest — Vite Production & Multi-Course Bundler Configuration
 * Supports:
 * 1. Capacitor 6 Native Android WebView (relative base './' & capacitor://localhost)
 * 2. Trusted Web Activity (TWA) & Cloudflare Pages Hosting
 * 3. Multi-Course Offline Asset Bundling (20594_os, 20109_linear_algebra_1, 20474_infi_1, 20582_networks)
 */
export default defineConfig({
  base: './',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    sourcemap: false,
    minify: 'esbuild',
    target: 'es2020',
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      },
      output: {
        entryFileNames: 'assets/[name].[hash].js',
        chunkFileNames: 'assets/[name].[hash].js',
        assetFileNames: 'assets/[name].[hash].[ext]'
      }
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    headers: {
      'Service-Worker-Allowed': '/'
    }
  },
  preview: {
    host: '0.0.0.0',
    port: 4173
  }
});
