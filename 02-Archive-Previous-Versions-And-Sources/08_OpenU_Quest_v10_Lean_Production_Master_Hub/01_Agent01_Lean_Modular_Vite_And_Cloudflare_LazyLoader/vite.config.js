import { defineConfig } from "vite";
import { resolve } from "node:path";
import fs from "node:fs";

const MAX_INITIAL_BUNDLE_BYTES = 500 * 1024; // 500 KB strict Wave 10 budget
const MAX_SINGLE_ASSET_BYTES = 10 * 1024 * 1024; // 10 MB (< Cloudflare 25 MiB cap)
const FORBIDDEN_MODEL_EXTS = [".gguf", ".onnx", ".safetensors", ".tflite", ".mlmodel"];

/**
 * Fail-Fast Vite Plugin enforcing Wave 10 Lean Production Guardrails:
 * 1. Initial entry payload (index.html + entry JS/CSS) < 500 KB
 * 2. Zero single asset > 10 MB (Cloudflare Pages safety margin)
 * 3. Zero forced local AI model weight files (No Gemma 4 / WebGPU bloat)
 */
function openuLeanBudgetGuard() {
  return {
    name: "openu-lean-budget-guard",
    enforce: "post",
    closeBundle() {
      const distDir = resolve(__dirname, "dist/www");
      if (!fs.existsSync(distDir)) return;

      let initialBytes = 0;
      const violations = [];

      function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = resolve(dir, entry.name);
          if (entry.isDirectory()) {
            walk(full);
            continue;
          }
          const stat = fs.statSync(full);
          const lower = entry.name.toLowerCase();

          if (FORBIDDEN_MODEL_EXTS.some((ext) => lower.endsWith(ext)) || lower.includes("gemma")) {
            violations.push(`FORBIDDEN_LOCAL_AI_MODEL: ${full}`);
          }
          if (stat.size > MAX_SINGLE_ASSET_BYTES) {
            violations.push(`ASSET_OVER_10MB (${(stat.size / 1048576).toFixed(2)} MB): ${full}`);
          }
          // Count initial entry files (index.html + root assets/entry-*.js|css)
          const rel = full.slice(distDir.length + 1).replace(/\\/g, "/");
          if (rel === "index.html" || /^assets\/(index|core-shell|app-shell).*\.(js|css)$/.test(rel)) {
            initialBytes += stat.size;
          }
        }
      }

      walk(distDir);
      if (initialBytes > MAX_INITIAL_BUNDLE_BYTES) {
        violations.push(`INITIAL_BUNDLE_OVER_500KB: ${(initialBytes / 1024).toFixed(1)} KB`);
      }
      if (violations.length > 0) {
        throw new Error("[OpenU Wave10 Budget Guard FAILED]\n" + violations.join("\n"));
      }
      console.log(
        `[OpenU Wave10 Budget Guard PASS] Initial entry: ${(initialBytes / 1024).toFixed(1)} KB (< 500 KB), 0 oversized assets, 0 local AI models.`
      );
    },
  };
}

export default defineConfig({
  base: "./",
  publicDir: "public",
  build: {
    outDir: "dist/www",
    emptyOutDir: true,
    target: "es2020",
    minify: "esbuild",
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 450,
    assetsInlineLimit: 4096,
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
      },
      output: {
        entryFileNames: "assets/core-shell-[hash].js",
        chunkFileNames: "assets/chunk-[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
        manualChunks(id) {
          if (id.includes("src/core/lazy_chunk_loader")) return "lazy-loader";
          if (id.includes("src/core/storage_quota_manager")) return "storage-quota";
          if (id.includes("src/core/event_bus")) return "event-bus";
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
    strictPort: false,
  },
  plugins: [openuLeanBudgetGuard()],
});
