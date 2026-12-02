# -*- coding: utf-8 -*-
"""
w10_08_qa_verification_suite.py
===============================
Automated multi-round QA, OWASP Security, Dec 1 2026 API Deprecation,
YAML Pipeline, Node ESM/CJS Unit Testing, and Headless Chromium verification
for Agent 08 (Wave 10).
"""

import json
import os
import re
import subprocess
import yaml

OUT_DIR = "/working_dir/c_863790483deff592/artifacts/file_generation/ttl=63d/output/wave10_agent08"
CHECK_WEB_APP = "/working_dir/c_863790483deff592/skills/web-app-generation/scripts/check_web_app.py"

FILES = [
    "cloudflare_worker_ai_proxy.js",
    "wrangler.toml",
    "w10_08_optin_cloud_ai_client.module.js",
    "release_pages_and_playstore.yml",
    "PLAYSTORE_CLOSED_TEST_CHECKLIST.md",
    "w10_08_cloud_ai_and_release_testbench.html",
]


def run_cmd(args, cwd=OUT_DIR):
    res = subprocess.run(args, cwd=cwd, capture_output=True, text=True)
    return res.returncode == 0, (res.stdout + "\n" + res.stderr).strip()


def main():
    results = []

    def record(name, ok, detail=""):
        results.append({"test": name, "passed": bool(ok), "detail": detail})
        status = "PASS" if ok else "FAIL"
        print(f"[{status}] {name}: {detail[:180]}")

    # 1. File presence & lean size check
    for fname in FILES:
        fpath = os.path.join(OUT_DIR, fname)
        exists = os.path.exists(fpath)
        sz = os.path.getsize(fpath) if exists else 0
        record(f"Asset exists & lean (<100KB): {fname}", exists and 200 < sz < 100_000, f"{sz:,} bytes")

    # 2. OWASP, Zero-Local-Model & Dec 1 2026 API Deprecation Static Scan
    for fname in ["cloudflare_worker_ai_proxy.js", "w10_08_optin_cloud_ai_client.module.js", "w10_08_cloud_ai_and_release_testbench.html"]:
        txt = open(os.path.join(OUT_DIR, fname), encoding="utf-8").read()
        has_eval = bool(re.search(r"\beval\s*\(", txt))
        has_fn = bool(re.search(r"\bnew\s+Function\s*\(", txt))
        has_25 = bool(re.search(r"gemini-2\.5", txt, re.I))
        has_key = bool(re.search(r"AIza[0-9A-Za-z\-_]{25,}", txt))
        record(f"OWASP & Dec-2026 Clean: {fname}", not (has_eval or has_fn or has_25 or has_key),
               f"eval={has_eval}, newFn={has_fn}, gemini25={has_25}, hardcodedKey={has_key}")

    # 3. Node.js ESM Unit Tests for Cloudflare Worker Proxy
    worker_test_js = r"""
    import worker, { scrubPii, validateOrigin, buildDecisionPayload, mapDecisionToHebrewFeedback, buildOralExamSystemPrompt } from '/tmp/w10_08_worker_test.mjs';

    const scrubbed = scrubPii('מייל test@openu.ac.il טלפון 052-7654321 ת.ז. 123456789 חוטי ליבה');
    if (scrubbed.includes('test@openu.ac.il') || scrubbed.includes('052-7654321') || scrubbed.includes('123456789') || scrubbed.includes('חוטי ליבה')) {
      throw new Error('PII or terminology scrub failed: ' + scrubbed);
    }
    if (!scrubbed.includes('תהליכונים')) throw new Error('Terminology normalization failed');

    if (validateOrigin('https://openu-quest.pages.dev', {}) !== 'https://openu-quest.pages.dev') throw new Error('Valid origin rejected');
    if (validateOrigin('https://evil.example.com', {}) !== null) throw new Error('Evil origin allowed');

    const dp = buildDecisionPayload({
      questionPrompt: 'מה תפקיד TRAP?',
      rubricPoints: ['מצב משתמש ומצב גרעין', 'שמירת PC ו-PSW'],
      referenceAnswer: 'מעבר ממצב משתמש למצב גרעין',
      studentAnswer: 'התהליך עובר ממצב משתמש למצב גרעין ושומר PC ו-PSW'
    });
    if (dp.model !== 'gemini-decision-1' || dp.decision_config.max_output_tokens !== 0) throw new Error('Decision payload non-compliant');

    const fb = mapDecisionToHebrewFeedback('FULL_CREDIT', 0.94, ['מצב משתמש ומצב גרעין'], 'מצב משתמש ומצב גרעין');
    if (fb.scorePct !== 100 || fb.outputTokensUsed !== 0) throw new Error('Feedback mapping failed');

    const prompt = buildOralExamSystemPrompt(2, 'תהליכונים');
    if (!prompt.includes('תהליכונים') || !prompt.includes('3 דקות')) throw new Error('Oral prompt check failed');

    // Test Worker fetch() directly: /api/v10/health
    const hRes = await worker.fetch(new Request('https://proxy.example/api/v10/health', { headers: { Origin: 'https://openu-quest.pages.dev' } }), {});
    if (hRes.status !== 200) throw new Error('Health endpoint failed: ' + hRes.status);
    const hJson = await hRes.json();
    if (!hJson.dec2026Compliant || hJson.localModelsRequired !== false) throw new Error('Health compliance mismatch');

    // Test Worker rejects missing Opt-In header with 403
    const noOptRes = await worker.fetch(new Request('https://proxy.example/api/v10/grade-open-answer', {
      method: 'POST',
      headers: { Origin: 'https://openu-quest.pages.dev', 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentAnswer: 'תשובה ארוכה מספיק לבדיקה' })
    }), {});
    if (noOptRes.status !== 403) throw new Error('Expected 403 without Opt-In, got ' + noOptRes.status);

    // Test Worker rejects disallowed origin with 403
    const evilRes = await worker.fetch(new Request('https://proxy.example/api/v10/health', {
      headers: { Origin: 'https://evil-attacker.com' }
    }), {});
    if (evilRes.status !== 403) throw new Error('Expected 403 on evil origin, got ' + evilRes.status);

    console.log('ALL_WORKER_UNIT_TESTS_PASSED');
    """
    open("/tmp/w10_08_worker_test.mjs", "w", encoding="utf-8").write(open(os.path.join(OUT_DIR, "cloudflare_worker_ai_proxy.js"), encoding="utf-8").read())
    ok, out = run_cmd(["node", "--input-type=module", "-e", worker_test_js])
    record("Cloudflare Worker ESM Unit & Security Tests", ok and "ALL_WORKER_UNIT_TESTS_PASSED" in out, out)

    # 4. Node.js Unit Tests for Client SDK
    client_test_js = r"""
    const sdk = require('./w10_08_optin_cloud_ai_client.module.js');
    sdk.init({ optInEnabled: false });
    (async () => {
      const res = await sdk.gradeOpenAnswer({
        questionPrompt: 'הסבר TRAP',
        rubricPoints: ['מצב משתמש ומצב גרעין', 'שמירת PC ו-PSW'],
        studentAnswer: 'מעבר ממצב משתמש למצב גרעין תוך שמירת PC ו-PSW על המחסנית'
      });
      if (!res.ok || res.mode !== 'offline_rubric' || res.result.scorePct !== 100) {
        throw new Error('Offline client grading failed: ' + JSON.stringify(res));
      }
      const oral = await sdk.startOralExamSession({ chapterNumber: 2, topicTitle: 'תהליכונים' });
      if (!oral.ok || oral.maxDurationSec !== 180 || oral.questions.length !== 3) {
        throw new Error('Oral session init failed');
      }
      sdk.cleanup();
      console.log('ALL_CLIENT_SDK_TESTS_PASSED');
    })();
    """
    ok, out = run_cmd(["node", "-e", client_test_js])
    record("Client SDK Unit & Offline Fallback Tests", ok and "ALL_CLIENT_SDK_TESTS_PASSED" in out, out)

    # 5. GitHub Actions YAML Validation
    yml_path = os.path.join(OUT_DIR, "release_pages_and_playstore.yml")
    try:
        wf = yaml.safe_load(open(yml_path, encoding="utf-8"))
        jobs = list((wf.get("jobs") or {}).keys())
        has_all = len(jobs) == 4 and "build_and_lean_gate" in jobs and "playwright_e2e_gate" in jobs and "deploy_cloudflare" in jobs and "android_capacitor_and_playstore" in jobs
        record("GitHub Actions YAML Parse & 4-Job Pipeline Check", has_all, f"jobs={jobs}")
    except Exception as exc:
        record("GitHub Actions YAML Parse & 4-Job Pipeline Check", False, str(exc))

    # 6. Headless Chromium Verification on Testbench HTML
    tb_html = os.path.join(OUT_DIR, "w10_08_cloud_ai_and_release_testbench.html")
    ok, out = run_cmd(["python3", CHECK_WEB_APP, tb_html])
    record("Headless Chromium Runtime Check (testbench HTML)", ok, out)

    passed = sum(1 for r in results if r["passed"])
    total = len(results)
    print(f"\nSUMMARY: {passed}/{total} checks passed.")
    if passed != total:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
