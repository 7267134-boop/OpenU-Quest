#!/usr/bin/env node
/**
 * Courseman In-App Shell/UI OTA Publisher -> Cloudflare R2 (app-shell/)
 * Usage:
 *   node scripts/publish_shell_to_r2.mjs --version 3.0.1 --build 8 --dir ../frontend --bucket courseman-content
 *
 * Hashes every UI file (SHA-256), builds shell-manifest.json, and uploads app-shell/* to R2
 * so users update the App UI/UX directly inside the app (zero APK re-download, $0 Free Tier!).
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

function parseArgs() {
  const args = process.argv.slice(2);
  const out = { bucket: 'courseman-content', dryRun: false };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--version') out.version = args[++i];
    else if (args[i] === '--build') out.build = Number(args[++i]);
    else if (args[i] === '--dir') out.dir = args[++i];
    else if (args[i] === '--bucket') out.bucket = args[++i];
    else if (args[i] === '--dry-run') out.dryRun = true;
  }
  if (!out.version || !out.build || !out.dir) {
    console.error('Usage: node publish_shell_to_r2.mjs --version <semver> --build <int> --dir <frontend_dir> [--bucket courseman-content] [--dry-run]');
    process.exit(1);
  }
  return out;
}

function walk(dir, base = dir) {
  let list = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) list = list.concat(walk(full, base));
    else if (entry.name !== 'shell-manifest.json') list.push(path.relative(base, full).replace(/\\/g, '/'));
  }
  return list.sort();
}

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

const cfg = parseArgs();
const absDir = path.resolve(cfg.dir);
const relFiles = walk(absDir);
const files = [];
let totalBytes = 0;

for (const rel of relFiles) {
  const full = path.join(absDir, rel);
  const size = fs.statSync(full).size;
  totalBytes += size;
  files.push({
    path: rel,
    sizeBytes: size,
    sha256: sha256(full),
  });
}

const manifest = {
  schemaVersion: '1.0.0',
  shellVersion: cfg.version,
  shellBuild: cfg.build,
  publishedAt: new Date().toISOString(),
  totalBytes,
  totalFiles: files.length,
  files,
};

const manifestPath = path.join(absDir, 'shell-manifest.json');
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
console.log(`Generated ${manifestPath}: v${cfg.version} (build ${cfg.build}), ${files.length} files (${(totalBytes / 1024).toFixed(1)} KB)`);

if (cfg.dryRun) {
  console.log('[DRY RUN] Skipping wrangler r2 object put.');
  process.exit(0);
}

const uploadList = [...relFiles, 'shell-manifest.json'];
const isWin = process.platform === 'win32';
const npxCmd = isWin ? 'npx.cmd' : 'npx';

for (const rel of uploadList) {
  const localFile = path.join(absDir, rel);
  const r2Key = `${cfg.bucket}/app-shell/${rel}`;
  console.log(`Uploading -> ${r2Key}`);
  execFileSync(npxCmd, ['wrangler', 'r2', 'object', 'put', r2Key, '--file', localFile, '--remote'], {
    stdio: 'inherit',
    shell: isWin,
  });
}

console.log(`\nDONE! App Shell v${cfg.version} (build ${cfg.build}) published to R2 app-shell/.`);
