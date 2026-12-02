#!/usr/bin/env node
/**
 * OpenU Quest OS 20594 v11.0-UNIFIED — Comprehensive Automated QA Suite
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const targetHtml = path.join(projectDir, "app", "src", "main", "assets", "public", "index.html");
const videosDir = path.join(projectDir, "app", "src", "main", "assets", "public", "videos");
const apkPath = path.join(projectDir, "app", "build", "outputs", "apk", "debug", "app-debug.apk");

const results = [];
function record(id, name, passed, details = "") {
  results.push({ id, name, passed: Boolean(passed), details });
  console.log(`[${passed ? "PASS" : "FAIL"}] ${id}: ${name}${details ? " — " + details : ""}`);
}

function runNodeCheck(code, label, tmpDir) {
  const safe = label.replace(/[^a-zA-Z0-9_.-]/g, "_").slice(0, 80) + ".js";
  const tmpFile = path.join(tmpDir, safe);
  fs.writeFileSync(tmpFile, code, "utf8");
  try {
    execFileSync(process.execPath, ["--check", tmpFile], { stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });
    return { ok: true, error: "" };
  } catch (err) {
    return { ok: false, error: (err.stderr || err.message || "").toString().trim().split("\n").slice(0, 4).join(" | ") };
  }
}

const html = fs.readFileSync(targetHtml, "utf8");
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "openu-v11-qa-"));

try {
  record("HTML-01", "Valid HTML5 unified payload", /<!DOCTYPE\s+html>/i.test(html) && html.includes("</html>"), `${(Buffer.byteLength(html) / 1048576).toFixed(2)} MB`);

  // Inline scripts check
  const allScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const inlineScripts = allScripts.filter((m) => !/type\s*=\s*["'](?:application\/json|text\/plain)["']/i.test(m[1] || ""));
  const inlineFails = [];
  inlineScripts.forEach((m, i) => {
    const r = runNodeCheck(m[2], `inline_${i}`, tmpDir);
    if (!r.ok) inlineFails.push(`#${i}: ${r.error}`);
  });
  record("JS-01", "Inline <script> blocks pass node --check", inlineScripts.length >= 2 && inlineFails.length === 0, `${inlineScripts.length - inlineFails.length}/${inlineScripts.length}`);

  // Decompress & verify all 28 embedded modules
  const modsMatch = html.match(/<script[^>]*id="w10-compressed-modules"[^>]*>([\s\S]*?)<\/script>/i);
  const modsTxt = zlib.gunzipSync(Buffer.from(modsMatch[1].trim(), "base64")).toString("utf8");
  const combChk = runNodeCheck(modsTxt, "combined_28_mods", tmpDir);
  record("JS-02", "Combined 28 compressed JS modules pass node --check", combChk.ok, `${(modsTxt.length / 1024).toFixed(1)} KB${combChk.ok ? "" : " | " + combChk.error}`);

  const headers = [...modsTxt.matchAll(/\/\* === ([^*]+) === \*\//g)];
  const modFails = [];
  for (let i = 0; i < headers.length; i++) {
    const start = headers[i].index;
    const end = i + 1 < headers.length ? headers[i + 1].index : modsTxt.length;
    const chk = runNodeCheck(modsTxt.slice(start, end), `mod_${i}_${headers[i][1]}`, tmpDir);
    if (!chk.ok) modFails.push(`${headers[i][1]}: ${chk.error}`);
  }
  record("JS-03", "All 28 individual embedded modules pass node --check", headers.length === 28 && modFails.length === 0, `${headers.length - modFails.length}/${headers.length}${modFails.length ? " | " + modFails.join("; ") : ""}`);

  // All 22 compressed bundles
  const bundlesMatch = html.match(/<script[^>]*id="w10-compressed-bundles"[^>]*>([\s\S]*?)<\/script>/i);
  const rawMap = JSON.parse(bundlesMatch[1].trim());
  const keys = Object.keys(rawMap);
  const decoded = {};
  const decodedRaw = {};
  const parseErrs = [];
  for (const k of keys) {
    try {
      const txt = zlib.gunzipSync(Buffer.from(rawMap[k], "base64")).toString("utf8");
      decodedRaw[k] = txt;
      decoded[k] = JSON.parse(txt);
    } catch (e) {
      parseErrs.push(`${k}: ${e.message}`);
    }
  }
  record("BND-01", "All 22 compressed JSON bundles parse cleanly", keys.length === 22 && parseErrs.length === 0, `${keys.length}/22`);

  const subCount = (decoded.dialoguesCh1to5?.subchapters?.length || 0) + (decoded.dialoguesCh6to10?.subchapters?.length || 0);
  record("BND-02", "61 OS 20594 subchapters present", subCount === 61, `${subCount}/61`);

  const q36 = decoded.questions36?.osQuestionsBank?.length || 0;
  const qv10 = decoded.w10_02_questionsV10?.osQuestionsV10?.length || 0;
  record("BND-03", "258 verified OS questions in both canonical banks", q36 === 258 && qv10 === 258, `q36=${q36}, qv10=${qv10}`);

  const examsCount = decoded.questions36?.examSessions36?.length || 0;
  record("BND-04", "36 exam sessions present", examsCount === 36, `${examsCount}/36`);

  const adCount = decoded.w10_04_activeDiscovery65?.prompts?.length || 0;
  record("BND-05", "65 Active Discovery prompts present", adCount === 65, `${adCount}/65`);

  const codeCount = decoded.w10_05_codingLabs24?.challenges?.length || 0;
  record("BND-06", "24 Tap-to-Code C/POSIX/xv6 challenges present", codeCount === 24, `${codeCount}/24`);

  const voicesCount = Object.keys(decoded.w10_5_naturalVoices40?.clips || {}).length;
  record("BND-07", "40 Natural 1.0x Israeli Hebrew MP3 voices embedded (v10.5)", voicesCount === 40, `${voicesCount}/40`);

  const placeholderHits = Object.entries(decodedRaw).filter(([, r]) => r.includes("אפשרות א'")).map(([k]) => k);
  record("QA-01", "Zero placeholder 'אפשרות א'' strings across all 22 bundles", placeholderHits.length === 0, placeholderHits.length ? placeholderHits.join(",") : "0 hits");

  const spoilerHits = [];
  for (const bank of [decoded.questions36?.osQuestionsBank || [], decoded.w10_02_questionsV10?.osQuestionsV10 || []]) {
    for (const q of bank) {
      for (const f of ["prompt", "promptHe", "question", "questionHe", "stem", "stemHe"]) {
        if (typeof q[f] === "string" && q[f].includes("הפתרון המלא:")) spoilerHits.push(q.id || f);
      }
    }
  }
  record("QA-02", "Zero leaked 'הפתרון המלא:' spoilers in question prompts", spoilerHits.length === 0, `${spoilerHits.length} leaks`);

  const legacyGemini = html.includes("gemini-2.5") || modsTxt.includes("gemini-2.5");
  record("QA-03", "Zero deprecated gemini-2.5-* references", !legacyGemini, legacyGemini ? "FOUND" : "0 hits");

  // Android native hooks & assets
  const hasNativeBridge = html.includes("window.OpenUNative") && html.includes("handleNativeBack") && html.includes("__openuNativeTtsEvent");
  record("AND-01", "Native Android TTS polyfill, Back handler & Safe Insets wired", hasNativeBridge, hasNativeBridge ? "wired" : "missing");

  const mp4s = fs.existsSync(videosDir) ? fs.readdirSync(videosDir).filter((f) => f.endsWith(".mp4")).sort() : [];
  record("AND-02", "All 10 Maayan Kinetic 720p MP4 videos bundled in Android assets", mp4s.length === 10, `${mp4s.length}/10`);

  const apkExists = fs.existsSync(apkPath);
  const apkMb = apkExists ? (fs.statSync(apkPath).size / 1048576).toFixed(2) : "0";
  record("AND-03", "Compiled Android Debug APK exists and is non-empty", apkExists && fs.statSync(apkPath).size > 15_000_000, `${apkMb} MB`);

  const failed = results.filter((r) => !r.passed);
  console.log(`\n=== SUMMARY: ${results.length - failed.length}/${results.length} PASSED ===`);
  if (failed.length > 0) process.exit(1);
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}
