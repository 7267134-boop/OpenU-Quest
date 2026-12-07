#!/usr/bin/env node
/**
 * Courseman OTA Course Pack Publisher -> Cloudflare R2
 * Usage:
 *   node scripts/publish_course_to_r2.mjs --course 20594 --version 17.0.0 --dir ../r2-ready-packs/course-20594 --bucket courseman-content
 *
 * Automatically hashes every file (SHA-256), builds course-manifest.json,
 * and uploads all bundles + manifest to Cloudflare R2 with zero app-store re-uploads!
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

function parseArgs() {
  const args = process.argv.slice(2);
  const out = { bucket: 'courseman-content', dryRun: false, skipAudioUpload: false };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--course') out.course = args[++i];
    else if (args[i] === '--version') out.version = args[++i];
    else if (args[i] === '--dir') out.dir = args[++i];
    else if (args[i] === '--bucket') out.bucket = args[++i];
    else if (args[i] === '--dry-run') out.dryRun = true;
    else if (args[i] === '--skip-audio-upload') out.skipAudioUpload = true;
  }
  if (!out.course || !out.version || !out.dir) {
    console.error('Usage: node publish_course_to_r2.mjs --course <id> --version <semver> --dir <folder> [--bucket courseman-content] [--dry-run]');
    process.exit(1);
  }
  return out;
}

function walk(dir, base = dir) {
  let list = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) list = list.concat(walk(full, base));
    else if (entry.name !== 'course-manifest.json') list.push(path.relative(base, full).replace(/\\/g, '/'));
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
let coreBytes = 0;
let audioBytes = 0;

for (const rel of relFiles) {
  const full = path.join(absDir, rel);
  const size = fs.statSync(full).size;
  const isAudioShard = /voiceCh\d+\.json\.gz$/.test(rel);
  const tier = isAudioShard ? 'audio_ondemand' : 'core';
  if (isAudioShard) audioBytes += size;
  else coreBytes += size;

  files.push({
    path: rel,
    tier,
    sizeBytes: size,
    sha256: sha256(full),
  });
}

const manifest = {
  schemaVersion: '1.0.0',
  courseId: cfg.course,
  version: cfg.version,
  publishedAt: new Date().toISOString(),
  coreSizeBytes: coreBytes,
  audioSizeBytes: audioBytes,
  totalFiles: files.length,
  files,
};

const manifestPath = path.join(absDir, 'course-manifest.json');
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf-8');
console.log(`Generated ${manifestPath}: ${files.length} files (Core ${(coreBytes / 1048576).toFixed(2)} MB, Audio ${(audioBytes / 1048576).toFixed(2)} MB)`);

if (cfg.dryRun) {
  console.log('[DRY RUN] Skipping wrangler r2 object put.');
  process.exit(0);
}

const uploadList = [
  ...files.filter((x) => !(cfg.skipAudioUpload && x.tier === 'audio_ondemand')).map((x) => x.path),
  'course-manifest.json',
];
for (const f of uploadList) {
  const r2Key = `${cfg.bucket}/course-${cfg.course}/${f}`;
  const localPath = path.join(absDir, f);
  console.log(`Uploading -> ${r2Key}`);
  if (process.platform === 'win32') {
    execFileSync('cmd.exe', ['/d', '/s', '/c', 'wrangler', 'r2', 'object', 'put', r2Key, '--file', localPath, '--remote'], {
      stdio: 'inherit',
    });
  } else {
    execFileSync('wrangler', ['r2', 'object', 'put', r2Key, '--file', localPath, '--remote'], {
      stdio: 'inherit',
    });
  }
}

console.log(`\nDONE! Course ${cfg.course} v${cfg.version} published to R2. Users will receive OTA updates automatically.`);
