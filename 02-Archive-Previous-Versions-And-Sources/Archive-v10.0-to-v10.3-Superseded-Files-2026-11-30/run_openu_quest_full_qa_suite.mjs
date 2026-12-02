#!/usr/bin/env node
/**
 * OpenU Quest OS 20594 — Comprehensive Automated QA Suite (Node.js)
 * Target: Standalone Offline HTML App (default: v10.2 STUDIO Offline App)
 *
 * Usage:
 *   node run_openu_quest_full_qa_suite.mjs [path/to/Offline_App.html]
 */

import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { execFileSync } from "node:child_process";

const DEFAULT_HTML =
  "/working_dir/c_7f6f7db29c8b83b7/artifacts/file_generation/ttl=63d/output/OpenU_Quest_OS20594_v10_2_STUDIO_Offline_App.html";

const targetPath = path.resolve(process.argv[2] || DEFAULT_HTML);

const results = [];

function record(id, name, passed, details = "") {
  results.push({ id, name, passed: Boolean(passed), details });
  const icon = passed ? "PASS" : "FAIL";
  console.log(`[${icon}] ${id}: ${name}${details ? " — " + details : ""}`);
}

function runNodeCheck(code, label, tmpDir) {
  const safeName = label.replace(/[^a-zA-Z0-9_.-]/g, "_").slice(0, 80) + ".js";
  const tmpFile = path.join(tmpDir, safeName);
  fs.writeFileSync(tmpFile, code, "utf8");
  try {
    execFileSync(process.execPath, ["--check", tmpFile], {
      stdio: ["ignore", "pipe", "pipe"],
      encoding: "utf8",
    });
    return { ok: true, error: "" };
  } catch (err) {
    const stderr = (err.stderr || err.message || "").toString().trim();
    return { ok: false, error: stderr.split("\n").slice(0, 4).join(" | ") };
  }
}

console.log("=================================================================");
console.log(" OpenU Quest OS 20594 — Full Automated QA Suite");
console.log(" Target:", targetPath);
console.log("=================================================================\n");

if (!fs.existsSync(targetPath)) {
  console.error(`ERROR: Target HTML file not found: ${targetPath}`);
  process.exit(1);
}

const htmlStat = fs.statSync(targetPath);
const html = fs.readFileSync(targetPath, "utf8");
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "openu-quest-qa-"));

try {
  // ---------------------------------------------------------------------------
  // 1. HTML Shell & Embedded JS Syntax Verification (`node --check`)
  // ---------------------------------------------------------------------------
  record(
    "HTML-01",
    "Valid HTML5 document & non-empty payload",
    /<!DOCTYPE\s+html>/i.test(html) && html.includes("</html>"),
    `size=${(htmlStat.size / 1048576).toFixed(2)} MB`
  );

  const allScripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const inlineJsScripts = [];
  allScripts.forEach((m, idx) => {
    const attrs = m[1] || "";
    const body = m[2] || "";
    const isDataTag =
      /type\s*=\s*["'](?:application\/json|text\/plain)["']/i.test(attrs) ||
      /id\s*=\s*["']w10-compressed-(?:bundles|modules)["']/i.test(attrs);
    if (!isDataTag && body.trim().length > 0) {
      inlineJsScripts.push({ idx, attrs: attrs.trim(), body });
    }
  });

  const inlineFailures = [];
  for (const s of inlineJsScripts) {
    const chk = runNodeCheck(s.body, `inline_script_${s.idx}`, tmpDir);
    if (!chk.ok) inlineFailures.push(`script#${s.idx}: ${chk.error}`);
  }
  record(
    "JS-01",
    "Inline <script> blocks pass `node --check`",
    inlineJsScripts.length > 0 && inlineFailures.length === 0,
    `${inlineJsScripts.length - inlineFailures.length}/${inlineJsScripts.length} passed` +
      (inlineFailures.length ? ` | errors: ${inlineFailures.join("; ")}` : "")
  );

  // Extract & decompress w10-compressed-modules
  const modsMatch = html.match(/<script[^>]*id="w10-compressed-modules"[^>]*>([\s\S]*?)<\/script>/i);
  let modsTxt = "";
  let extractedModules = [];

  if (modsMatch) {
    try {
      modsTxt = zlib.gunzipSync(Buffer.from(modsMatch[1].trim(), "base64")).toString("utf8");
      const combinedCheck = runNodeCheck(modsTxt, "combined_w10_modules", tmpDir);
      record(
        "JS-02",
        "Combined decompressed `w10-compressed-modules` passes `node --check`",
        combinedCheck.ok,
        `${(modsTxt.length / 1024).toFixed(1)} KB` + (combinedCheck.ok ? "" : ` | ${combinedCheck.error}`)
      );

      // Split into individual embedded modules via `/* === ... === */` headers
      const headerMatches = [...modsTxt.matchAll(/\/\* === ([^*]+) === \*\//g)];
      for (let i = 0; i < headerMatches.length; i++) {
        const start = headerMatches[i].index;
        const end = i + 1 < headerMatches.length ? headerMatches[i + 1].index : modsTxt.length;
        const name = headerMatches[i][1].trim();
        let code = modsTxt.slice(start, end);
        // Strip trailing standalone `;` separator comments if any are left cleanly (valid JS anyway)
        extractedModules.push({ index: i, name, code });
      }

      const modFailures = [];
      for (const mod of extractedModules) {
        const chk = runNodeCheck(mod.code, `mod_${String(mod.index).padStart(2, "0")}_${mod.name}`, tmpDir);
        if (!chk.ok) modFailures.push(`${mod.name}: ${chk.error}`);
      }
      record(
        "JS-03",
        "Every individual embedded JS module passes `node --check`",
        extractedModules.length > 0 && modFailures.length === 0,
        `${extractedModules.length - modFailures.length}/${extractedModules.length} modules passed` +
          (modFailures.length ? ` | failed: ${modFailures.join("; ")}` : "")
      );
    } catch (err) {
      record("JS-02", "Decompress `w10-compressed-modules`", false, err.message);
      record("JS-03", "Every individual embedded JS module passes `node --check`", false, "Skipped due to decompression failure");
    }
  } else {
    record("JS-02", "Locate `w10-compressed-modules` tag", false, "Tag not found");
    record("JS-03", "Every individual embedded JS module passes `node --check`", false, "Tag not found");
  }

  // ---------------------------------------------------------------------------
  // 2. All 22 Compressed JSON Bundles Verification
  // ---------------------------------------------------------------------------
  const bundlesMatch = html.match(/<script[^>]*id="w10-compressed-bundles"[^>]*>([\s\S]*?)<\/script>/i);
  const decodedBundles = {};
  const decodedBundleRaw = {};
  let bundleParseErrors = [];
  let bundleKeys = [];

  if (bundlesMatch) {
    const rawMap = JSON.parse(bundlesMatch[1].trim());
    bundleKeys = Object.keys(rawMap);
    for (const key of bundleKeys) {
      try {
        const rawJson = zlib.gunzipSync(Buffer.from(rawMap[key], "base64")).toString("utf8");
        decodedBundleRaw[key] = rawJson;
        decodedBundles[key] = JSON.parse(rawJson);
      } catch (err) {
        bundleParseErrors.push(`${key}: ${err.message}`);
      }
    }
  }

  record(
    "BND-01",
    "All 22 compressed bundles present and parse as valid JSON",
    bundleKeys.length === 22 && bundleParseErrors.length === 0,
    `count=${bundleKeys.length}/22, valid=${bundleKeys.length - bundleParseErrors.length}/22` +
      (bundleParseErrors.length ? ` | errors: ${bundleParseErrors.join("; ")}` : "")
  );

  // 61 subchapters
  const sc1to5 = decodedBundles.dialoguesCh1to5?.subchapters?.length ?? 0;
  const sc6to10 = decodedBundles.dialoguesCh6to10?.subchapters?.length ?? 0;
  const totalSubchapters = sc1to5 + sc6to10;
  record(
    "BND-02",
    "61 course subchapters present (Ch 1–5 + Ch 6–10)",
    totalSubchapters === 61,
    `Ch1-5=${sc1to5}, Ch6-10=${sc6to10}, total=${totalSubchapters}`
  );

  // 258 OS questions
  const osQ36 = decodedBundles.questions36?.osQuestionsBank?.length ?? 0;
  const osQV10 = decodedBundles.w10_02_questionsV10?.osQuestionsV10?.length ?? 0;
  record(
    "BND-03",
    "258 OS 20594 questions present in both canonical banks",
    osQ36 === 258 && osQV10 === 258,
    `questions36.osQuestionsBank=${osQ36}, w10_02_questionsV10.osQuestionsV10=${osQV10}`
  );

  // 0 occurrences of `אפשרות א'` across all 22 bundles
  const efsharutHits = [];
  for (const [k, raw] of Object.entries(decodedBundleRaw)) {
    const matches = raw.match(/אפשרות א'/g);
    if (matches && matches.length > 0) {
      efsharutHits.push(`${k}(${matches.length})`);
    }
  }
  record(
    "BND-04",
    "0 placeholder occurrences of `אפשרות א'` across all 22 bundles",
    efsharutHits.length === 0,
    efsharutHits.length === 0 ? "0 occurrences" : `found in: ${efsharutHits.join(", ")}`
  );

  // 0 spoilers `הפתרון המלא:` in question prompts & option texts
  const spoilerLeaks = [];
  function scanQuestionBankForSpoilers(bankName, arr) {
    if (!Array.isArray(arr)) return;
    arr.forEach((q, idx) => {
      const qid = q.id || q.questionId || `#${idx}`;
      const stemFields = ["prompt", "promptHe", "question", "questionHe", "stem", "stemHe", "promptHtml"];
      for (const f of stemFields) {
        if (typeof q[f] === "string" && q[f].includes("הפתרון המלא:")) {
          spoilerLeaks.push(`${bankName}[${idx}](${qid}).${f}`);
        }
      }
      if (Array.isArray(q.options)) {
        q.options.forEach((opt, oi) => {
          if (typeof opt === "string" && opt.includes("הפתרון המלא:")) {
            spoilerLeaks.push(`${bankName}[${idx}](${qid}).options[${oi}]`);
          } else if (opt && typeof opt === "object") {
            for (const f of ["text", "textHe", "textHtml", "label"]) {
              if (typeof opt[f] === "string" && opt[f].includes("הפתרון המלא:")) {
                spoilerLeaks.push(`${bankName}[${idx}](${qid}).options[${oi}].${f}`);
              }
            }
          }
        });
      }
    });
  }
  scanQuestionBankForSpoilers("questions36.osQuestionsBank", decodedBundles.questions36?.osQuestionsBank);
  scanQuestionBankForSpoilers("w10_02_questionsV10.osQuestionsV10", decodedBundles.w10_02_questionsV10?.osQuestionsV10);
  record(
    "BND-05",
    "0 `הפתרון המלא:` spoilers leaked in question prompts or option texts",
    spoilerLeaks.length === 0,
    spoilerLeaks.length === 0
      ? "0 spoilers"
      : `${spoilerLeaks.length} leaks: ${spoilerLeaks.slice(0, 8).join(", ")}${spoilerLeaks.length > 8 ? ` (+${spoilerLeaks.length - 8} more)` : ""}`
  );

  // 36 exam sessions
  const exQ36 = decodedBundles.questions36?.examSessions36?.length ?? 0;
  const exV10 = decodedBundles.w10_02_questionsV10?.examSessions36?.length ?? 0;
  record(
    "BND-06",
    "36 exam sessions present",
    exQ36 === 36 && exV10 === 36,
    `questions36.examSessions36=${exQ36}, w10_02_questionsV10.examSessions36=${exV10}`
  );

  // 304 micro videos
  const mvBundle = decodedBundles.w9_07_microvideos || {};
  const mvStatsTotal = mvBundle.stats?.totalClips ?? 0;
  let mvCounted = 0;
  for (const val of Object.values(mvBundle.bySubchapter || {})) {
    if (Array.isArray(val)) mvCounted += val.length;
    else if (val && Array.isArray(val.videos)) mvCounted += val.videos.length;
  }
  record(
    "BND-07",
    "304 micro-videos present in `w9_07_microvideos`",
    mvStatsTotal === 304 && mvCounted === 304,
    `stats.totalClips=${mvStatsTotal}, counted=${mvCounted}`
  );

  // 35+ human voice recordings
  const hvClipsRaw = decodedBundles.w10_2_humanVoices?.clips;
  const hvList = Array.isArray(hvClipsRaw)
    ? hvClipsRaw
    : hvClipsRaw && typeof hvClipsRaw === "object"
      ? Object.values(hvClipsRaw)
      : [];
  const hvNonEmpty = hvList.filter((c) => {
    if (typeof c === "string") return c.length > 32;
    if (c && typeof c === "object") {
      const payload = c.dataUrl || c.audioBase64 || c.src || c.mp3Base64 || c.b64 || "";
      return typeof payload === "string" && payload.length > 32;
    }
    return false;
  }).length;
  record(
    "BND-08",
    "35+ human voice recordings embedded in `w10_2_humanVoices`",
    hvList.length >= 35 && hvNonEmpty === hvList.length,
    `clips=${hvList.length}, validNonEmpty=${hvNonEmpty}`
  );

  // ---------------------------------------------------------------------------
  // 3. Security, Offline-Purity, Terminology & Runtime Safety
  // ---------------------------------------------------------------------------

  // 0 eval()
  const evalInline = inlineJsScripts.reduce((acc, s) => acc + (s.body.match(/\beval\s*\(/g) || []).length, 0);
  const evalMods = (modsTxt.match(/\beval\s*\(/g) || []).length;
  record(
    "SEC-01",
    "0 `eval()` calls across inline scripts and embedded JS modules",
    evalInline === 0 && evalMods === 0,
    `inline=${evalInline}, modules=${evalMods}`
  );

  // 0 external CDNs
  const htmlWithoutDataScripts = html.replace(
    /<script[^>]*id="w10-compressed-(?:bundles|modules)"[^>]*>[\s\S]*?<\/script>/gi,
    ""
  );
  const extTagUrls = [
    ...htmlWithoutDataScripts.matchAll(/(?:src|href)\s*=\s*["'](https?:\/\/[^"']+)["']/gi),
  ].map((m) => m[1]);
  const extCssImports = [
    ...htmlWithoutDataScripts.matchAll(/@import\s+(?:url\()?["']?(https?:\/\/[^"')]+)["']?\)?/gi),
  ].map((m) => m[1]);
  const allExtCdns = [...extTagUrls, ...extCssImports];
  record(
    "SEC-02",
    "0 external CDN dependencies in HTML/CSS/script tags",
    allExtCdns.length === 0,
    allExtCdns.length === 0 ? "0 external URLs" : `found: ${allExtCdns.join(", ")}`
  );

  // 0 `חוטי ליבה` in displayed texts (all 22 bundles + visible HTML outside script/style)
  const visibleHtml = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[\s\S]*?<\/style>/gi, "");
  const hotLibaHtml = (visibleHtml.match(/חוטי ליבה|חוט ליבה/g) || []).length;
  const hotLibaBundles = [];
  for (const [k, raw] of Object.entries(decodedBundleRaw)) {
    const m = raw.match(/חוטי ליבה|חוט ליבה/g);
    if (m && m.length > 0) hotLibaBundles.push(`${k}(${m.length})`);
  }
  record(
    "TERM-01",
    "0 `חוטי ליבה` / `חוט ליבה` occurrences in displayed HTML and all 22 data bundles",
    hotLibaHtml === 0 && hotLibaBundles.length === 0,
    `visibleHTML=${hotLibaHtml}, bundles=${hotLibaBundles.length ? hotLibaBundles.join(", ") : "0"}`
  );

  // 0 `node:open` recursion in DialogueFeedPlayer
  const dfpMod = extractedModules.find((m) => /w8_02_cumulative_dialogue_feed_player/i.test(m.name));
  if (dfpMod) {
    const recursiveEmitMatches = [
      ...dfpMod.code.matchAll(/EventBus\.emit\s*\(\s*['"]node:open['"]/g),
    ];
    const safeOpenedMatches = [
      ...dfpMod.code.matchAll(/EventBus\.emit\s*\(\s*['"]node:opened['"]/g),
    ];
    record(
      "RT-01",
      "0 recursive `EventBus.emit('node:open')` in DialogueFeedPlayer",
      recursiveEmitMatches.length === 0,
      `recursive 'node:open' emits=${recursiveEmitMatches.length}, safe 'node:opened' emits=${safeOpenedMatches.length}`
    );
  } else {
    record("RT-01", "Locate DialogueFeedPlayer module (`w8_02_cumulative_dialogue_feed_player`)", false, "Module not found");
  }
} finally {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

// Summary
const passedCount = results.filter((r) => r.passed).length;
const failedCount = results.length - passedCount;

console.log("\n=================================================================");
console.log(` SUMMARY: ${passedCount}/${results.length} checks PASSED | ${failedCount} FAILED`);
console.log("=================================================================");
console.log(
  JSON.stringify(
    {
      target: targetPath,
      totalChecks: results.length,
      passed: passedCount,
      failed: failedCount,
      status: failedCount === 0 ? "PASS" : "FAIL",
      failedChecks: results.filter((r) => !r.passed),
    },
    null,
    2
  )
);

process.exit(failedCount === 0 ? 0 : 1);
