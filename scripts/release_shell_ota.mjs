#!/usr/bin/env node
/**
 * Courseman (קורסמן) — Permanent 1-Command In-App Shell/UI OTA Release Publisher
 * ==============================================================================
 * Usage:
 *   node scripts/release_shell_ota.mjs --version 3.0.2 --build 9 --notes "שיפורי עיצוב ותיקוני באגים"
 *   node scripts/release_shell_ota.mjs --version 3.0.1 --build 8 --dry-run
 *
 * Publishes UI/UX updates (HTML/CSS/JS/Icons) directly to Cloudflare R2 (app-shell/)
 * and updates Cloudflare Worker APP_LATEST.shellVersion / shellBuild so every user
 * updates in 1 tap INSIDE the app — ZERO APK re-download, ZERO Play Store, $0 Free Tier!
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

function parseArgs() {
  const args = process.argv.slice(2);
  const out = { bucket: 'courseman-content', dryRun: false, notes: '' };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--version') out.version = args[++i];
    else if (args[i] === '--build') out.build = Number(args[++i]);
    else if (args[i] === '--notes') out.notes = args[++i];
    else if (args[i] === '--bucket') out.bucket = args[++i];
    else if (args[i] === '--dry-run') out.dryRun = true;
  }
  if (!out.version || !out.build || Number.isNaN(out.build)) {
    console.error('Usage: node scripts/release_shell_ota.mjs --version <semver> --build <int> [--notes "<hebrew notes>"] [--dry-run]');
    process.exit(1);
  }
  return out;
}

const cfg = parseArgs();
const ROOT = process.cwd();
const PLAT = path.join(ROOT, '01-Production-Final-Release', 'Courseman-Platform');
const FE = path.join(PLAT, 'frontend');
const ANDROID_PUBLIC = path.join(PLAT, 'Courseman-Android-Studio', 'app', 'src', 'main', 'assets', 'public');
const WORKER_DIR = path.join(PLAT, 'cloudflare-backend');
const WORKER_JS = path.join(WORKER_DIR, 'src', 'index.js');

// 1. Update frontend/index.html pill + frontend/app.js default shellVersion/shellBuild
const idxPath = path.join(FE, 'index.html');
let idxHtml = fs.readFileSync(idxPath, 'utf8');
idxHtml = idxHtml.replace(/(<span id="cm-app-ver-pill" class="cm-hero-ver">)v[^<]+(<\/span>)/, `$1v${cfg.version}$2`);
fs.writeFileSync(idxPath, idxHtml, 'utf8');

const appPath = path.join(FE, 'app.js');
let appJs = fs.readFileSync(appPath, 'utf8');
appJs = appJs.replace(
  /shellVersion:\s*'[^']+',\s*shellBuild:\s*\d+/,
  `shellVersion: '${cfg.version}', shellBuild: ${cfg.build}`
);
fs.writeFileSync(appPath, appJs, 'utf8');

// 2. Mirror frontend/* -> Android assets/public/* (guarantees 100% parity!)
for (const f of ['index.html', 'styles.css', 'app.js', 'coursePackManager.js', 'gk_catalog.js', 'gk_ui.js', 'manifest.webmanifest']) {
  fs.copyFileSync(path.join(FE, f), path.join(ANDROID_PUBLIC, f));
}
console.log(`✅ Updated frontend & mirrored to Android assets/public (v${cfg.version}, build ${cfg.build})`);

// 3. Update Cloudflare Worker APP_LATEST.shellVersion / shellBuild / optional releaseNotesHe
let workerSrc = fs.readFileSync(WORKER_JS, 'utf8');
workerSrc = workerSrc.replace(/shellVersion:\s*'[^']+'/, `shellVersion: '${cfg.version}'`);
workerSrc = workerSrc.replace(/shellBuild:\s*\d+/, `shellBuild: ${cfg.build}`);
if (cfg.notes) {
  const safeNotes = cfg.notes.replace(/'/g, "\\'");
  workerSrc = workerSrc.replace(/releaseNotesHe:\s*'[^']*'/, `releaseNotesHe: '${safeNotes}'`);
}
fs.writeFileSync(WORKER_JS, workerSrc, 'utf8');
console.log(`✅ Updated cloudflare-backend/src/index.js APP_LATEST (shellVersion=${cfg.version}, shellBuild=${cfg.build})`);

// 4. Run full CI verification suite BEFORE touching Cloudflare!
console.log('\n=== Running CI Verification Gate ===');
execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'ci_verify.mjs')], { cwd: ROOT, stdio: 'inherit' });

// 5. Publish app-shell/* to Cloudflare R2
const pubArgs = [
  path.join(WORKER_DIR, 'scripts', 'publish_shell_to_r2.mjs'),
  '--version', cfg.version,
  '--build', String(cfg.build),
  '--dir', FE,
  '--bucket', cfg.bucket,
];
if (cfg.dryRun) pubArgs.push('--dry-run');
execFileSync(process.execPath, pubArgs, { cwd: WORKER_DIR, stdio: 'inherit' });

if (cfg.dryRun) {
  console.log('\n[DRY RUN] Skipping wrangler deploy and live HTTPS check.');
  process.exit(0);
}

// 6. Deploy Cloudflare Worker
const isWin = process.platform === 'win32';
const npxCmd = isWin ? 'npx.cmd' : 'npx';
console.log('\n=== Deploying Cloudflare Worker ===');
execFileSync(npxCmd, ['wrangler', 'deploy'], { cwd: WORKER_DIR, stdio: 'inherit', shell: isWin });

// 7. Verify live Shell OTA endpoints over HTTPS
console.log('\n=== Verifying Live Shell OTA Endpoints ===');
const mResp = await fetch('https://courseman-api.7267134.workers.dev/api/shell/manifest');
if (!mResp.ok) throw new Error(`Live /api/shell/manifest returned HTTP ${mResp.status}`);
const mJson = await mResp.json();
const fResp = await fetch('https://courseman-api.7267134.workers.dev/api/shell/file/app.js');
if (!fResp.ok) throw new Error(`Live /api/shell/file/app.js returned HTTP ${fResp.status}`);
const fLen = (await fResp.arrayBuffer()).byteLength;

console.log(`🎉 LIVE IN-APP SHELL OTA VERIFIED: v${mJson.shellVersion} (build ${mJson.shellBuild}), ${mJson.totalFiles} files (${(mJson.totalBytes / 1024).toFixed(1)} KB), app.js=${fLen} B`);
console.log('Every user with v3.0.1+ will now receive the 1-tap in-app UI update automatically!');
