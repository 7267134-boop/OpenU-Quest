#!/usr/bin/env python3
"""
OpenU Quest Wave 9 — Agent 01 Automated MCQ & Runtime Regression Smoke Test
Tests w9_01_runtime_bugfixes_and_mcq_patch.module.js live inside OpenU_Quest_v8_Flagship_Master_App.html
using Headless Chromium across 4 mobile/tablet viewports + Night Mode.
"""
import json
import os
import re
import subprocess
import sys
import time
from selenium import webdriver
from selenium.webdriver.chrome.options import Options

MOD_PATH = "artifacts/file_generation/ttl=63d/output/w9_01/w9_01_runtime_bugfixes_and_mcq_patch.module.js"
BASELINE_HTML = "downloads/OpenU_Quest_v8_Flagship_Master_App.html"
SHOT_DIR = "artifacts/file_generation/ttl=63d/intermediate"


def static_audit(mod_path):
    res = subprocess.run(["node", "--check", mod_path], capture_output=True, text=True)
    assert res.returncode == 0, f"node --check failed: {res.stderr}"

    txt = open(mod_path, encoding="utf-8").read()
    forbidden = [
        ("eval(", r"\beval\s*\("),
        ("new Function(", r"new\s+Function\s*\("),
        ("external script", r"<script[^>]+src\s*=\s*['\"]https?://"),
        ("חוטי ליבה", r"חוטי ליבה"),
        ("חוט ליבה", r"חוט ליבה"),
        ("בגובה העיניים", r"בגובה העיניים"),
        ("היסט אגודל", r"היסט אגודל"),
        ("Hot-Retry", r"Hot-Retry"),
        ("תכלס", r"תכלס"),
        ("זורם זורם", r"זורם זורם"),
    ]
    hits = []
    for label, pat in forbidden:
        c = len(re.findall(pat, txt))
        if c:
            hits.append(f"{label}={c}")
    assert not hits, f"Static audit failed: {hits}"
    return {"node_check": "PASS", "owasp_and_terminology": "PASS", "size_bytes": os.path.getsize(mod_path)}


def run_live_chromium_qa():
    raw_html = open(BASELINE_HTML, encoding="utf-8").read()
    patch_js = open(MOD_PATH, encoding="utf-8").read()

    # Inject patch cleanly before </body> (in memory only — never mutates read-only v8.2 baseline!)
    assert "</body>" in raw_html, "Missing </body> in baseline HTML"
    patched_html = raw_html.replace("</body>", f"<script>\n{patch_js}\n</script>\n</body>", 1)

    opts = Options()
    opts.add_argument("--headless=new")
    opts.add_argument("--no-sandbox")
    opts.add_argument("--disable-dev-shm-usage")
    opts.add_argument("--disable-gpu")
    opts.add_argument("--window-size=390,844")
    opts.set_capability("goog:loggingPrefs", {"browser": "ALL"})
    driver = webdriver.Chrome(options=opts)
    driver.set_window_size(390, 844)

    report = {"static": static_audit(MOD_PATH), "live": {}, "viewports": []}
    try:
        driver.get("about:blank")
        driver.execute_script("document.open(); document.write(arguments[0]); document.close();", patched_html)
        time.sleep(2.2)

        # Clear initial load logs (e.g. WebGL software fallback warning)
        _ = driver.get_log("browser")

        # 1. Verify Wave 9 Contract & Init
        contract = driver.execute_script("""
            const api = window.OpenU && window.OpenU.Wave9 && window.OpenU.Wave9.RuntimeBugfixAndMCQPatch;
            if (!api) return { ok: false };
            api.init({});
            const h = api.getHealthStatus();
            window.__w9Events = [];
            ['mcq:rendered', 'mcq:validated', 'question:answered', 'xp:gained'].forEach(ev => {
                window.OpenU.EventBus.on(ev, (p) => window.__w9Events.push({ ev, p }));
            });
            return {
                ok: true,
                version: api.version,
                agentId: api.agentId,
                hasMountQuestions: typeof window.OpenU.Wave8.PedagogyAndQuestions.mountQuestions === 'function',
                patchesInstalled: h.patchesInstalled,
                totalOsMcqsAvailable: h.totalOsMcqsAvailable,
                totalExamsAvailable: h.totalExamsAvailable
            };
        """)
        report["live"]["contract"] = contract
        assert contract["ok"] and contract["version"] == "9.0.0", f"Contract fail: {contract}"
        assert contract["hasMountQuestions"], "mountQuestions adapter missing on w8_09"
        assert contract["totalOsMcqsAvailable"] >= 230, f"Too few MCQs: {contract['totalOsMcqsAvailable']}"
        assert contract["totalExamsAvailable"] == 36, f"Expected 36 exams: {contract['totalExamsAvailable']}"

        # 2. Open Exams Hub via bottom dock button ("📝 בחינות")
        mcq_flow = driver.execute_script("""
            const btn = document.querySelector('button[data-dock="exams"]');
            if (!btn) return { err: 'missing exams dock button' };
            btn.click();
            const hub = document.querySelector('.w9-mcq-hub');
            const cs = hub ? getComputedStyle(hub) : null;
            const opts = Array.from(document.querySelectorAll('.w9-opt-btn'));
            const letters = opts.map(o => (o.querySelector('.w9-opt-letter') || {}).textContent);
            const promptTxt = (document.querySelector('.w9-q-prompt') || {}).innerText || '';
            const firstQid = (document.querySelector('.w9-mcq-stage') || {}).dataset?.qid || '';
            return {
                hubPresent: Boolean(hub),
                hubBg: cs ? cs.backgroundColor : null,
                hubPadding: cs ? cs.padding : null,
                optionsCount: opts.length,
                letters,
                promptLen: promptTxt.length,
                firstQid
            };
        """)
        time.sleep(0.4)
        driver.save_screenshot(os.path.join(SHOT_DIR, "w9_01_patched_mcq_mobile.png"))
        report["live"]["mcq_initial_render"] = mcq_flow
        assert mcq_flow["hubPresent"] and mcq_flow["hubPadding"] != "0px", f"Hub unstyled: {mcq_flow}"
        assert mcq_flow["optionsCount"] >= 4, f"Expected >=4 MCQ options: {mcq_flow}"
        assert mcq_flow["letters"][:4] == ["א", "ב", "ג", "ד"], f"Bad Hebrew letters: {mcq_flow['letters']}"
        assert mcq_flow["promptLen"] > 15, f"Empty prompt: {mcq_flow}"

        # 3. Click Option 0 -> Verify Feedback + Distractor Breakdown + Next Question
        mcq_interact = driver.execute_script("""
            const firstQid = document.querySelector('.w9-mcq-stage').dataset.qid;
            document.querySelectorAll('.w9-opt-btn')[0].click();
            const fbVisible = getComputedStyle(document.getElementById('w9-feedback-slot')).display !== 'none';
            const distractorsCount = document.querySelectorAll('.w9-distractor-item').length;
            const hasHighlight = document.querySelectorAll('.w9-opt-btn.is-correct').length === 1;
            document.getElementById('w9-next-q').click();
            const secondQid = document.querySelector('.w9-mcq-stage').dataset.qid;
            return { fbVisible, distractorsCount, hasHighlight, advanced: secondQid !== firstQid, firstQid, secondQid };
        """)
        report["live"]["mcq_interaction"] = mcq_interact
        assert mcq_interact["fbVisible"] and mcq_interact["hasHighlight"] and mcq_interact["distractorsCount"] >= 4, f"Feedback fail: {mcq_interact}"
        assert mcq_interact["advanced"], f"Did not advance to next question: {mcq_interact}"

        # 4. Test Chapter Filter (Ch 3) & Search ("TLB")
        filter_res = driver.execute_script("""
            document.querySelector('[data-w9-ch="3"]').click();
            const ch3CountText = document.querySelector('.w9-filter-bar .w9-pill').innerText;
            const inp = document.getElementById('w9-mcq-search');
            inp.value = 'TLB';
            inp.dispatchEvent(new Event('input', { bubbles: true }));
            const tlbPrompt = (document.querySelector('.w9-q-prompt') || {}).innerText || '';
            return { ch3CountText, tlbFound: tlbPrompt.length > 0 };
        """)
        report["live"]["filter_and_search"] = filter_res
        assert filter_res["tlbFound"], f"Search filter failed: {filter_res}"

        # 5. Test 36 Official Exams Tab -> Launch Exam #1 & Click Option
        exam36_res = driver.execute_script("""
            document.querySelector('[data-w9-tab="exams36"]').click();
            const cardsCount = document.querySelectorAll('.w9-exam-card').length;
            document.querySelector('[data-launch-exam][data-timed="0"]').click();
            const optsCount = document.querySelectorAll('.w9-opt-btn').length;
            if (optsCount) document.querySelectorAll('.w9-opt-btn')[0].click();
            const fbVisible = document.getElementById('w9-feedback-slot') && getComputedStyle(document.getElementById('w9-feedback-slot')).display !== 'none';
            return { cardsCount, optsCount, fbVisible };
        """)
        report["live"]["exams36_tab"] = exam36_res
        assert exam36_res["cardsCount"] == 36, f"Expected 36 exam cards, got {exam36_res['cardsCount']}"
        assert exam36_res["optsCount"] >= 4 and exam36_res["fbVisible"], f"Exam #1 MCQ fail: {exam36_res}"

        # 6. Test Night Mode + Responsive Overflow across 4 Viewports
        for w, h in [(360, 800), (390, 844), (412, 915), (768, 1024)]:
            driver.set_window_size(w, h)
            time.sleep(0.2)
            vp = driver.execute_script("""
                return {
                    sw: document.documentElement.scrollWidth,
                    cw: document.documentElement.clientWidth,
                    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
                };
            """)
            report["viewports"].append({"w": w, "h": h, **vp})
            assert not vp["overflow"], f"Overflow at {w}x{h}: {vp}"

        # Night Mode screenshot on 390x844
        driver.set_window_size(390, 844)
        driver.execute_script("document.body.classList.add('night-mode');")
        time.sleep(0.25)
        driver.save_screenshot(os.path.join(SHOT_DIR, "w9_01_patched_mcq_night.png"))
        driver.execute_script("document.body.classList.remove('night-mode');")

        # 7. Test Chapter Exam Node Routing (node:open '3.E')
        node_3e = driver.execute_script("""
            window.OpenU.EventBus.emit('node:open', { nodeId: '3.E' });
        """)
        time.sleep(0.35)
        node_3e_check = driver.execute_script("""
            const ov = document.getElementById('w8-stage-overlay');
            const title = (document.getElementById('w8-stage-title') || {}).innerText || '';
            const optsCount = document.querySelectorAll('.w9-opt-btn').length;
            return { open: ov && ov.classList.contains('open'), title, optsCount };
        """)
        report["live"]["node_3E_routing"] = node_3e_check
        assert node_3e_check["open"] and "פרק 3" in node_3e_check["title"] and node_3e_check["optsCount"] >= 4, f"3.E routing fail: {node_3e_check}"

        # 8. Test Go-Beyond Self-Healing Error Boundary
        heal_check = driver.execute_script("""
            const api = window.OpenU.Wave9.RuntimeBugfixAndMCQPatch;
            const tmp = document.createElement('div');
            api.runWithErrorBoundary(tmp, () => { throw new Error('simulated_module_crash'); });
            return {
                renderedBoundary: Boolean(tmp.querySelector('.w9-error-boundary')),
                healedCount: api.getHealthStatus().healedErrorsCount
            };
        """)
        report["live"]["error_boundary"] = heal_check
        assert heal_check["renderedBoundary"] and heal_check["healedCount"] >= 1, f"Error boundary fail: {heal_check}"

        # 9. Test Escape Key Closing + Zero-Leak Cleanup + EventBus + Zero SEVERE Console Errors
        final_check = driver.execute_script("""
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            const ov = document.getElementById('w8-stage-overlay');
            const h = window.OpenU.Wave9.RuntimeBugfixAndMCQPatch.getHealthStatus();
            const evCounts = {};
            (window.__w9Events || []).forEach(e => { evCounts[e.ev] = (evCounts[e.ev] || 0) + 1; });
            return {
                overlayClosedByEsc: ov && !ov.classList.contains('open'),
                activeRafs: h.activeRafs,
                activeIntervals: h.activeIntervals,
                activeTimeouts: h.activeTimeouts,
                activeListeners: h.activeListeners,
                evCounts
            };
        """)
        report["live"]["escape_and_cleanup"] = final_check
        assert final_check["overlayClosedByEsc"], f"Escape did not close overlay: {final_check}"
        assert final_check["activeRafs"] == 0 and final_check["activeIntervals"] == 0 and final_check["activeListeners"] == 0, f"Leak detected: {final_check}"
        assert final_check["evCounts"].get("mcq:rendered", 0) >= 2 and final_check["evCounts"].get("mcq:validated", 0) >= 2, f"Missing Wave9 events: {final_check}"

        logs = driver.get_log("browser")
        severe = [l for l in logs if l.get("level") == "SEVERE"]
        report["live"]["severe_console_errors"] = severe
        assert len(severe) == 0, f"Severe console errors detected: {severe}"

        print("W9_01_ALL_REGRESSION_TESTS_PASSED_100_PERCENT")
        print(json.dumps(report, ensure_ascii=False, indent=2))
    finally:
        driver.quit()


if __name__ == "__main__":
    run_live_chromium_qa()
