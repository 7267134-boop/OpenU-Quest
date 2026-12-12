#!/usr/bin/env node
/**
 * Courseman (קורסמן) Automated CI & Free-Tier Guardrail Suite
 * Runs in ~3-5 seconds with ZERO external npm dependencies ($0 on GitHub Actions).
 */
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import crypto from 'crypto';
import { execFileSync } from 'child_process';

const ROOT = process.cwd();
const PLAT = path.join(ROOT, '01-Production-Final-Release', 'Courseman-Platform');
const ANDROID = path.join(PLAT, 'Courseman-Android-Studio');
const FRONTEND = path.join(PLAT, 'frontend');
const ANDROID_PUBLIC = path.join(ANDROID, 'app', 'src', 'main', 'assets', 'public');
const WORKER = path.join(PLAT, 'cloudflare-backend', 'src', 'index.js');

let passed = 0;
let failed = 0;

function check(label, ok, detail = '') {
  if (ok) {
    passed++;
    console.log(`  [PASS] ${label}${detail ? ' — ' + detail : ''}`);
  } else {
    failed++;
    console.error(`  [FAIL] ${label}${detail ? ' — ' + detail : ''}`);
  }
}

function sha256File(p) {
  return crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
}

function checkJsSyntax(relPath) {
  const full = path.join(ROOT, relPath);
  if (!fs.existsSync(full)) {
    check(`JS syntax: ${relPath}`, false, 'File missing');
    return;
  }
  try {
    execFileSync(process.execPath, ['--check', full], { stdio: 'pipe' });
    check(`JS syntax: ${relPath}`, true);
  } catch (err) {
    check(`JS syntax: ${relPath}`, false, String(err.stderr || err.message).trim());
  }
}

console.log('\n=== 1. JavaScript Syntax Validity ===');
const COURSE_DIRS = [
  { id: '20594', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20594', minShards: 10 },
  { id: '20940', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20940', minShards: 8 },
  { id: '20906', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20906', minShards: 9 },
  { id: '20551', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20551', minShards: 11 },
  { id: '20948', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20948', minShards: 7 },
  { id: '20604', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20604', minShards: 7 },
  { id: '20109', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20109', minShards: 12 },
  { id: '20905', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20905', minShards: 8 },
  { id: '20229', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20229', minShards: 11 },
  { id: '20474', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20474', minShards: 8 },
  { id: '20475', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_20475', minShards: 7 },
  { id: 'gk_git', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_gk_git', minShards: 1 },
  { id: 'gk_linux', dir: '01-Production-Final-Release/Courseman-Platform/courses_master/course_gk_linux', minShards: 1 },
];

for (const f of [
  'scripts/release_shell_ota.mjs',
  '01-Production-Final-Release/Courseman-Platform/cloudflare-backend/scripts/publish_shell_to_r2.mjs',
  '01-Production-Final-Release/Courseman-Platform/cloudflare-backend/src/index.js',
  '01-Production-Final-Release/Courseman-Platform/frontend/app.js',
  '01-Production-Final-Release/Courseman-Platform/frontend/coursePackManager.js',
  '01-Production-Final-Release/Courseman-Platform/frontend/gk_ui.js',
  '01-Production-Final-Release/Courseman-Platform/frontend/gk_catalog.js',
  '01-Production-Final-Release/Courseman-Platform/Courseman-Android-Studio/app/src/main/assets/public/app.js',
  '01-Production-Final-Release/Courseman-Platform/Courseman-Android-Studio/app/src/main/assets/public/coursePackManager.js',
  '01-Production-Final-Release/Courseman-Platform/Courseman-Android-Studio/app/src/main/assets/public/gk_ui.js',
  '01-Production-Final-Release/Courseman-Platform/Courseman-Android-Studio/app/src/main/assets/public/gk_catalog.js',
  ...COURSE_DIRS.map((c) => `${c.dir}/app/app.js`),
]) {
  checkJsSyntax(f);
}

console.log('\n=== 2. Hub & Unified 13-Course Engine Parity ===');
for (const f of ['index.html', 'styles.css', 'app.js', 'coursePackManager.js', 'gk_catalog.js', 'gk_ui.js']) {
  const a = path.join(FRONTEND, f);
  const b = path.join(ANDROID_PUBLIC, f);
  check(`Hub parity (${f})`, fs.existsSync(a) && fs.existsSync(b) && sha256File(a) === sha256File(b));
}
const baseAppPath = path.join(ROOT, COURSE_DIRS[0].dir, 'app/app.js');
const baseAppSrc = fs.readFileSync(baseAppPath, 'utf8');
const baseAppSha = sha256File(baseAppPath);
const baseCssSha = sha256File(path.join(ROOT, COURSE_DIRS[0].dir, 'app/styles.css'));
check('Master Engine defines playAudioKey() (3-stage lesson audio fix)', baseAppSrc.includes('function playAudioKey('));
check('Master Engine includes mountInteractiveWidget trailing-semicolon/IIFE fix', baseAppSrc.includes("replace(/;+\\s*$/, '')"));
for (const c of COURSE_DIRS.slice(1)) {
  check(`Unified engine parity 20594==${c.id} (app.js)`, sha256File(path.join(ROOT, c.dir, 'app/app.js')) === baseAppSha);
  check(`Unified engine parity 20594==${c.id} (styles.css)`, sha256File(path.join(ROOT, c.dir, 'app/styles.css')) === baseCssSha);
}

console.log('\n=== 3. All 13 Courses Content, 100% Studio Voice Coverage & R2 Free-Tier Size ===');
const COURSES = COURSE_DIRS.map((c) => ({ id: c.id, dir: path.join(ROOT, c.dir), minShards: c.minShards }));

let totalR2Bytes = 0;
const FORBIDDEN_BRAND_RX = /האוניברסיטה הפתוחה|il\.ac\.openu|openu\.ac\.il/i;

for (const c of COURSES) {
  const bundlesDir = path.join(c.dir, 'bundles');
  const ccPath = path.join(bundlesDir, 'courseContent.json.gz');
  const ccRaw = zlib.gunzipSync(fs.readFileSync(ccPath)).toString('utf8');
  const cc = JSON.parse(ccRaw);

  check(`Course ${c.id} zero copyright strings in courseContent`, !FORBIDDEN_BRAND_RX.test(ccRaw));

  // Walk total directory size (excluding manifest)
  let courseBytes = 0;
  for (const sub of ['', 'app', 'bundles']) {
    const dp = path.join(c.dir, sub);
    if (!fs.existsSync(dp)) continue;
    for (const ent of fs.readdirSync(dp, { withFileTypes: true })) {
      if (ent.isFile() && ent.name !== 'course-manifest.json') {
        courseBytes += fs.statSync(path.join(dp, ent.name)).size;
      }
    }
  }
  totalR2Bytes += courseBytes;

  // Load all voice shards
  const voiceFiles = fs.readdirSync(bundlesDir).filter((f) => f.startsWith('voiceCh') && f.endsWith('.json.gz')).sort();
  check(`Course ${c.id} voice shard count >= ${c.minShards}`, voiceFiles.length >= c.minShards, `found ${voiceFiles.length}`);

  const voiceKeys = new Set();
  let corruptClips = 0;
  for (const vf of voiceFiles) {
    const obj = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(bundlesDir, vf))).toString('utf8'));
    for (const [k, v] of Object.entries(obj.clips || {})) {
      voiceKeys.add(k);
      if (!v || typeof v.dataUrl !== 'string' || !v.dataUrl.startsWith('data:audio/mpeg;base64,') || v.dataUrl.length < 500) {
        corruptClips++;
      }
    }
  }

  let totalTurns = 0;
  let matchedTurns = 0;
  for (const ch of (cc.chapters || [])) {
    for (const s of (ch.subchapters || [])) {
      for (const t of (s.topics || [])) {
        for (const tr of (t.dialogue || [])) {
          totalTurns++;
          if (tr.audioKey && voiceKeys.has(tr.audioKey)) matchedTurns++;
        }
      }
    }
  }
  check(`Course ${c.id} 100% voice coverage`, totalTurns > 0 && matchedTurns === totalTurns, `${matchedTurns}/${totalTurns} turns matched`);
  check(`Course ${c.id} zero corrupt audio clips`, corruptClips === 0, `corrupt=${corruptClips}`);

  const clObj = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(bundlesDir, 'chapterLabs.json.gz'))).toString('utf8'));
  const labsMap = clObj.labs || {};
  const labsOk = Object.keys(labsMap).length > 0 && Object.values(labsMap).every((l) => l && l.nodeId && (l.initJs || l.code));
  check(`Course ${c.id} chapterLabs valid nodeId + JS`, labsOk, `${Object.keys(labsMap).length} labs`);

  const ehObj = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(bundlesDir, 'examsHub.json.gz'))).toString('utf8'));
  check(`Course ${c.id} examsHub has bank array`, Array.isArray(ehObj.bank) && ehObj.bank.length > 0, `bank=${(ehObj.bank || []).length}`);
}

const totalR2Mb = totalR2Bytes / (1024 * 1024);
check('Cloudflare R2 Free-Tier storage guardrail (< 8,000 MB / 10 GB)', totalR2Mb < 8000, `${totalR2Mb.toFixed(2)} MB (${(totalR2Mb / 100).toFixed(2)}% of 10 GB free)`);

console.log('\n=== 4. Copyright, Policy, Full-Course-Only & Cloudflare Cost Guardrails ===');
const workerSrc = fs.readFileSync(WORKER, 'utf8');
const hubJs = fs.readFileSync(path.join(FRONTEND, 'app.js'), 'utf8');
const hubHtml = fs.readFileSync(path.join(FRONTEND, 'index.html'), 'utf8');
const manifestXml = fs.readFileSync(path.join(ANDROID, 'app', 'src', 'main', 'AndroidManifest.xml'), 'utf8');
const stringsXml = fs.readFileSync(path.join(ANDROID, 'app', 'src', 'main', 'res', 'values', 'strings.xml'), 'utf8');
const appGradle = fs.readFileSync(path.join(ANDROID, 'app', 'build.gradle'), 'utf8');

check('Worker has ZERO R2 list() Class-A operations', !workerSrc.includes('CONTENT_BUCKET.list('));
check('Worker serves Google Play mandatory /privacy & /delete-account & DELETE /api/auth/me',
  workerSrc.includes("path === '/privacy'") && workerSrc.includes("path === '/delete-account'") && workerSrc.includes("path === '/api/auth/me'"));
check('Worker /api/tracks queries D1 tracks & track_topics tables',
  workerSrc.includes("path === '/api/tracks'") && workerSrc.includes('FROM tracks') && workerSrc.includes('FROM track_topics') && !workerSrc.includes('specialization_tracks'));
check('Worker embeds appLatest inside /api/catalog (1 single startup request)', workerSrc.includes('appLatest: APP_LATEST'));
check('Worker supports In-App Shell/UI OTA (/api/shell/manifest & /api/shell/file)',
  workerSrc.includes("path === '/api/shell/manifest'") && workerSrc.includes('shellFileMatch'));
const otaJava = fs.readFileSync(path.join(ANDROID, 'app', 'src', 'main', 'java', 'app', 'courseman', 'learn', 'OtaPackEngine.java'), 'utf8');
const mainJava = fs.readFileSync(path.join(ANDROID, 'app', 'src', 'main', 'java', 'app', 'courseman', 'learn', 'MainActivity.java'), 'utf8');
const packMgrJs = fs.readFileSync(path.join(FRONTEND, 'coursePackManager.js'), 'utf8');
check('Permanent In-App Shell/UI OTA wired end-to-end (Android Java + Hub JS)',
  otaJava.includes('installOrUpdateShell(') && otaJava.includes('resolveShellFile(') &&
  mainJava.includes('installOrUpdateShell(') && mainJava.includes('resolveShellFile(') &&
  packMgrJs.includes('installOrUpdateShell') && hubJs.includes('triggerShellUpdate('));
check('Worker app update downloadUrl points to GitHub (zero Play Store links)', workerSrc.includes('github.com/7267134-boop/OpenU-Quest') && !workerSrc.includes('play.google.com'));
check('Worker enforces D1 stateJson size safety cap (<= 128 KB)', workerSrc.includes('131072'));
check('Hub enforces full-course-only downloads (no "ליבה מהירה")', !hubJs.includes('ליבה מהירה'));
check('Hub & Android UI have ZERO forbidden copyright strings',
  !FORBIDDEN_BRAND_RX.test(hubHtml) && !FORBIDDEN_BRAND_RX.test(hubJs) && !FORBIDDEN_BRAND_RX.test(stringsXml));
check('Android package ID is app.courseman.learn', appGradle.includes('applicationId "app.courseman.learn"'));
check('AndroidManifest avoids Play-restricted SCHEDULE_EXACT_ALARM', !manifestXml.includes('SCHEDULE_EXACT_ALARM'));

console.log(`\n========================================`);
console.log(`CI SUMMARY: ${passed} passed, ${failed} failed`);
console.log(`========================================\n`);

if (failed > 0) process.exit(1);
