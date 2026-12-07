#!/usr/bin/env python3
"""
build_v11_unified.py
====================
Master Unifier & Verifier for OpenU Quest — Course 20594 (Operating Systems) v11.0-UNIFIED.

Fuses ALL verified production components into ONE flagship, Android-Studio-ready & offline-runnable app:
  1. Verified v10.1-FINAL core (26 JS modules + 21 gzipped JSON bundles: 91 nodes, 61 subchapters,
     61 #ffffff interactive simulations, 10 canvas flagship games G01-G10, 304 micro-videos,
     258 verified OS 20594 questions, 36 exam sessions, 65 Active Discovery prompts,
     24 C/POSIX/xv6 Tap-to-Code labs, FSRS-6 engine, 5 live characters / 369 RGBA poses).
  2. v10.5 Natural 1.0x Voice Studio (StudioHumanVoicesV102 + 40 real mastered Israeli Hebrew MP3 clips)
     embedded as bundle #22 + module #27.
  3. v10.3 Ultra-Polish Animations & Game Juice (w10_3_ultra_polish_animations_and_games.module.js)
     embedded as module #28.
  4. 10 Maayan Kinetic 720p MP4 Chapter Explainer Videos (ch01..ch10_kinetic_720p.mp4) copied into
     app/src/main/assets/public/videos/ and wired into both the Videos Theater and every lesson's Action Strip.
  5. Full Wave 10 UI wiring (Active Discovery 65 in every lesson, Tap-to-Code chapter deep links,
     Opt-In Oral/Open-Answer Coach, FSRS-6 10-Chapter Mastery Heatmap & Ghost Duels League Dashboard).
  6. Native Android WebView bridge:
     - window.speechSynthesis + SpeechSynthesisUtterance polyfill backed by Android TextToSpeech (he-IL)
     - window.OpenU.handleNativeBack() for Predictive Back / Back button
     - Safe-area CSS insets (--android-inset-top / --android-inset-bottom)
     - Native Haptics & Native Share integration.
"""

import base64
import gzip
import json
import re
import shutil
import subprocess
import sys
import tempfile
import zipfile
from datetime import datetime, timezone
from pathlib import Path

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

SCRIPT_DIR = Path(__file__).resolve().parent
ANDROID_PROJECT_DIR = SCRIPT_DIR.parent
PROD_DIR = ANDROID_PROJECT_DIR.parent
WORKSPACE_ROOT = PROD_DIR.parent
ARCHIVE_DIR = WORKSPACE_ROOT / "02-Archive-Previous-Versions-And-Sources"

ASSETS_PUBLIC_DIR = ANDROID_PROJECT_DIR / "app" / "src" / "main" / "assets" / "public"
ASSETS_VIDEOS_DIR = ASSETS_PUBLIC_DIR / "videos"
STANDALONE_HTML_OUT = PROD_DIR / "OpenU_Quest_OS20594_v11_0_UNIFIED_Offline_App.html"


def find_existing(candidates):
    for p in candidates:
        if p.exists():
            return p
    raise FileNotFoundError("None of the expected paths exist:\n  " + "\n  ".join(str(c) for c in candidates))


def gzip_b64(raw_bytes: bytes) -> str:
    return base64.b64encode(gzip.compress(raw_bytes, compresslevel=9)).decode("ascii")


def node_check_code(code: str, label: str, tmp_dir: Path):
    safe = re.sub(r"[^A-Za-z0-9_.-]+", "_", label)[:80] + ".js"
    fp = tmp_dir / safe
    fp.write_text(code, encoding="utf-8")
    proc = subprocess.run(
        ["node", "--check", str(fp)],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=30,
    )
    if proc.returncode != 0:
        raise RuntimeError(f"JS syntax check failed for {label}:\n{proc.stderr.strip()}")


def extract_v105_voice_studio(v105_path: Path):
    raw = v105_path.read_text(encoding="utf-8")
    m_bank = re.search(r'<script[^>]+id="bank-data"[^>]*>([\s\S]*?)</script>', raw)
    if not m_bank:
        raise RuntimeError("Could not locate #bank-data in v10.5 Voice Studio HTML")
    bank_json_text = m_bank.group(1).strip()
    bank_obj = json.loads(bank_json_text)
    if len(bank_obj.get("clips", {})) < 40:
        raise RuntimeError(f"Expected 40 clips in v10.5 voice bank, found {len(bank_obj.get('clips', {}))}")

    scripts = list(re.finditer(r'<script([^>]*)>([\s\S]*?)</script>', raw))
    if len(scripts) < 2:
        raise RuntimeError("Could not locate StudioHumanVoicesV102 script in v10.5 Voice Studio HTML")
    js_body = scripts[1].group(2)

    # Strip the standalone auto-mount IIFE at the very end that reads #bank-data
    marker = "var bank = JSON.parse(document.getElementById('bank-data')"
    idx = js_body.find(marker)
    if idx != -1:
        # Walk backwards to the opening "(function () {" of that auto-mount IIFE
        iife_start = js_body.rfind("(function", 0, idx)
        if iife_start != -1:
            js_body = js_body[:iife_start].rstrip()

    return bank_json_text.encode("utf-8"), bank_obj, js_body


def build_html_document(bundles_json_str: str, comp_mods_b64: str) -> str:
    return f"""<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover" />
  <meta name="theme-color" content="#0F172A" />
  <link rel="icon" href="data:," />
  <title>OpenU Quest v11.0 UNIFIED — מערכות הפעלה 20594</title>
  <style>
    :root {{
      --w8-bg: #f1f5f9;
      --w8-surface: #ffffff;
      --w8-ink: #0f172a;
      --w8-accent: #2563eb;
      --android-inset-top: env(safe-area-inset-top, 0px);
      --android-inset-bottom: env(safe-area-inset-bottom, 0px);
    }}
    * {{ box-sizing: border-box; -webkit-tap-highlight-color: transparent; }}
    html, body {{
      margin: 0;
      padding: 0;
      width: 100%;
      min-height: 100vh;
      font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif;
      background: var(--w8-bg);
      color: var(--w8-ink);
      overflow-x: hidden;
    }}
    .w8-sim-surface, .w8-video-surface, canvas.sim-canvas, svg.sim-svg {{
      background-color: #ffffff !important;
      color: #0f172a !important;
    }}
    #w8-world-backdrop {{
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      opacity: 0.34;
      transition: opacity 0.35s ease;
    }}
    #w8-boot-splash {{
      position: fixed;
      inset: 0;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 14px;
      background: linear-gradient(145deg, #0b1020 0%, #1e3a8a 52%, #0284c7 100%);
      color: #fff;
      padding: 24px;
      text-align: center;
      transition: opacity 0.35s ease;
    }}
    #w8-boot-splash.hidden {{ opacity: 0; pointer-events: none; }}
    .w8-boot-bar {{
      width: min(320px, 85vw);
      height: 10px;
      background: rgba(255, 255, 255, 0.22);
      border-radius: 999px;
      overflow: hidden;
    }}
    .w8-boot-fill {{
      height: 100%;
      width: 14%;
      background: linear-gradient(90deg, #34d399, #38bdf8, #fbbf24);
      border-radius: 999px;
      transition: width 0.22s ease;
    }}
    #w8-map-root {{
      width: 100%;
      min-height: 100vh;
      position: relative;
      z-index: 1;
      padding-top: var(--android-inset-top);
      padding-bottom: calc(124px + var(--android-inset-bottom));
    }}
    #w9-topbar-settings-slot {{
      position: fixed;
      top: calc(12px + var(--android-inset-top));
      left: 12px;
      z-index: 950;
      display: flex;
      gap: 8px;
      align-items: center;
    }}
    #w8-quick-dock {{
      position: fixed;
      bottom: calc(12px + var(--android-inset-bottom));
      left: 50%;
      transform: translateX(-50%);
      z-index: 900;
      display: flex;
      gap: 6px;
      padding: 7px 10px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.96);
      backdrop-filter: blur(12px);
      box-shadow: 0 12px 32px rgba(15, 23, 42, 0.36);
      max-width: calc(100vw - 14px);
      overflow-x: auto;
      scrollbar-width: none;
    }}
    #w8-quick-dock::-webkit-scrollbar {{ display: none; }}
    .w8-dock-btn {{
      border: none;
      border-radius: 999px;
      padding: 9px 13px;
      min-height: 42px;
      font-size: 13px;
      font-weight: 700;
      color: #fff;
      background: rgba(255, 255, 255, 0.14);
      cursor: pointer;
      white-space: nowrap;
      transition: transform 0.12s, background 0.15s;
    }}
    .w8-dock-btn:active {{ transform: scale(0.95); }}
    .w8-dock-btn.primary {{ background: #2563eb; }}
    .w8-dock-btn.accent {{ background: #059669; }}
    .w8-dock-btn.code {{ background: #7c3aed; }}
    #w8-stage-overlay {{
      position: fixed;
      inset: 0;
      z-index: 1200;
      display: none;
      flex-direction: column;
      background: #f8fafc;
      color: #0f172a;
      overflow: hidden;
    }}
    #w8-stage-overlay.open {{ display: flex; }}
    .w8-stage-topbar {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: calc(10px + var(--android-inset-top)) 14px 10px;
      background: #fff;
      border-bottom: 2px solid #e2e8f0;
      flex-shrink: 0;
    }}
    .w8-stage-title {{
      font-size: 15px;
      font-weight: 800;
      color: #0f172a;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      flex: 1;
      text-align: center;
    }}
    .w8-stage-back {{
      border: none;
      border-radius: 12px;
      padding: 8px 13px;
      min-height: 40px;
      background: #0f172a;
      color: #fff;
      font-weight: 700;
      font-size: 13.5px;
      cursor: pointer;
      flex-shrink: 0;
    }}
    #w8-stage-body {{
      flex: 1;
      overflow-y: auto;
      padding: 12px 12px calc(92px + var(--android-inset-bottom));
      -webkit-overflow-scrolling: touch;
      position: relative;
    }}
    /* Ensure Settings Drawer sits cleanly above stage overlay */
    .ou-w9-drawer-backdrop, .ou-w9-settings-drawer, #ou-w9-settings-drawer {{
      z-index: 2500 !important;
    }}
    /* v11 Unified UI Components */
    .v11-tabs {{
      display: flex;
      gap: 8px;
      padding: 6px;
      background: #e2e8f0;
      border-radius: 14px;
      margin: 0 auto 14px;
      max-width: 720px;
      flex-wrap: wrap;
    }}
    .v11-tab-btn {{
      flex: 1;
      min-width: 130px;
      border: none;
      border-radius: 10px;
      padding: 10px 12px;
      font-size: 13.5px;
      font-weight: 800;
      cursor: pointer;
      background: transparent;
      color: #334155;
      transition: all 0.16s ease;
    }}
    .v11-tab-btn.active {{
      background: #ffffff;
      color: #0f172a;
      box-shadow: 0 3px 10px rgba(15, 23, 42, 0.12);
    }}
    .v11-action-strip {{
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      align-items: center;
      padding: 10px 12px;
      margin: 0 auto 12px;
      max-width: 820px;
      background: linear-gradient(135deg, #eff6ff 0%, #f0fdf4 100%);
      border: 1.5px solid #bfdbfe;
      border-radius: 16px;
    }}
    .v11-pill-btn {{
      border: 1.5px solid #cbd5e1;
      background: #ffffff;
      color: #0f172a;
      border-radius: 999px;
      padding: 7px 12px;
      min-height: 36px;
      font-size: 12.5px;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      transition: transform 0.12s, background 0.15s, border-color 0.15s;
    }}
    .v11-pill-btn:active {{ transform: scale(0.96); }}
    .v11-pill-btn.active {{
      background: #2563eb;
      color: #ffffff;
      border-color: #1d4ed8;
    }}
    .v11-pill-btn.code-pill {{
      background: #f5f3ff;
      border-color: #c4b5fd;
      color: #5b21b6;
    }}
    .v11-drawer-panel {{
      max-width: 820px;
      margin: 0 auto 14px;
      background: #ffffff;
      border: 1.5px solid #cbd5e1;
      border-radius: 16px;
      padding: 12px;
      box-shadow: 0 8px 24px rgba(15, 23, 42, 0.08);
    }}
    .v11-video-box {{
      width: 100%;
      border-radius: 12px;
      background: #0b1020;
      overflow: hidden;
    }}
    .v11-video-box video {{
      width: 100%;
      max-height: 420px;
      display: block;
      background: #000;
    }}
    .v11-video-grid {{
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
      gap: 10px;
      margin-top: 12px;
    }}
    .v11-ch-card {{
      border: 1.5px solid #e2e8f0;
      border-radius: 14px;
      padding: 11px;
      background: #ffffff;
      cursor: pointer;
      text-align: right;
      transition: transform 0.12s, border-color 0.15s, box-shadow 0.15s;
    }}
    .v11-ch-card:hover, .v11-ch-card.active {{
      border-color: #2563eb;
      box-shadow: 0 6px 16px rgba(37, 99, 235, 0.14);
    }}
    .v11-kpi-grid {{
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(125px, 1fr));
      gap: 10px;
      margin-bottom: 14px;
    }}
    .v11-kpi-card {{
      background: #ffffff;
      border: 1.5px solid #e2e8f0;
      border-radius: 16px;
      padding: 14px 12px;
      text-align: center;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.05);
    }}
    .v11-kpi-val {{ font-size: 24px; font-weight: 900; color: #0f172a; }}
    .v11-kpi-lbl {{ font-size: 12px; font-weight: 700; color: #475569; margin-top: 4px; }}
    .v11-heat-grid {{
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
      gap: 8px;
      margin-top: 10px;
    }}
    .v11-heat-cell {{
      border: 1.5px solid #e2e8f0;
      border-radius: 12px;
      padding: 10px;
      background: #ffffff;
      cursor: pointer;
      text-align: right;
    }}
    .v11-bar-bg {{
      width: 100%;
      height: 7px;
      border-radius: 999px;
      background: #e2e8f0;
      overflow: hidden;
      margin-top: 6px;
    }}
    .v11-bar-fill {{
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #2563eb, #10b981);
    }}
    .v11-lb-row {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 12px;
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      margin-bottom: 6px;
    }}
    .v11-lb-row.me {{
      background: #eff6ff;
      border-color: #60a5fa;
      font-weight: 800;
    }}
  </style>
</head>
<body>
  <div id="w8-boot-splash" aria-live="polite">
    <div style="font-size:46px;">🚀</div>
    <h1 style="margin:0;font-size:23px;font-weight:900;">OpenU Quest v11.0 — מערכות הפעלה 20594</h1>
    <div id="w8-boot-status" style="font-size:13.5px;opacity:0.92;">טוען 91 שלבים, 61 סימולציות, 40 קולות טבעיים, 10 סרטוני 720p, 24 מעבדות קוד ו-36 בחינות...</div>
    <div class="w8-boot-bar"><div id="w8-boot-fill" class="w8-boot-fill"></div></div>
  </div>

  <div id="w8-world-backdrop" aria-hidden="true"></div>
  <div id="w9-topbar-settings-slot" aria-label="הגדרות מהירות"></div>
  <main id="w8-map-root"></main>

  <nav id="w8-quick-dock" aria-label="ניווט מהיר">
    <button type="button" class="w8-dock-btn primary" data-dock="continue">▶ המשך</button>
    <button type="button" class="w8-dock-btn code" data-dock="codelabs">💻 מעבדות קוד</button>
    <button type="button" class="w8-dock-btn accent" data-dock="coach">🎯 מאמן בחינות</button>
    <button type="button" class="w8-dock-btn" data-dock="exams">📝 בחינות</button>
    <button type="button" class="w8-dock-btn" data-dock="videos">🎬 סרטונים 720p</button>
    <button type="button" class="w8-dock-btn" data-dock="audio">🎙️ קולות ושמע</button>
    <button type="button" class="w8-dock-btn" data-dock="settings">⚙️ הגדרות</button>
    <button type="button" class="w8-dock-btn" data-dock="league">🏆 ליגה ומפה</button>
  </nav>

  <section id="w8-stage-overlay" role="dialog" aria-modal="true" aria-label="מסך למידה">
    <header class="w8-stage-topbar">
      <button type="button" id="w8-stage-close" class="w8-stage-back">← חזרה למפה</button>
      <div id="w8-stage-title" class="w8-stage-title">OpenU Quest 20594</div>
      <div id="w8-stage-xp" style="font-weight:800;font-size:13px;color:#1d4ed8;flex-shrink:0;">⚡ 0 XP</div>
    </header>
    <div id="w8-stage-body"></div>
  </section>

  <script>
  (function () {{
    'use strict';
    window.OpenU = window.OpenU || {{}};
    window.OpenU.Wave8 = window.OpenU.Wave8 || {{}};
    window.OpenU.Wave9 = window.OpenU.Wave9 || {{}};
    window.OpenU.Wave10 = window.OpenU.Wave10 || {{}};
    window.OpenU.Wave11 = window.OpenU.Wave11 || {{}};

    if (!window.OpenU.EventBus) {{
      var listeners = Object.create(null);
      window.OpenU.EventBus = {{
        on: function (evt, fn) {{
          if (!evt || typeof fn !== 'function') return function () {{}};
          if (!listeners[evt]) listeners[evt] = [];
          listeners[evt].push(fn);
          return function () {{ var a = listeners[evt]; if (!a) return; var i = a.indexOf(fn); if (i !== -1) a.splice(i, 1); }};
        }},
        off: function (evt, fn) {{ var a = listeners[evt]; if (!a) return; var i = a.indexOf(fn); if (i !== -1) a.splice(i, 1); }},
        emit: function (evt, payload) {{ var a = listeners[evt]; if (!a) return; a.slice().forEach(function (fn) {{ try {{ fn(payload); }} catch (_e) {{}} }}); }}
      }};
    }}

    /* Android Safe-Area Insets Receiver (called by MainActivity.java) */
    window.__openuSetSafeInsets = function (topPx, bottomPx) {{
      try {{
        document.documentElement.style.setProperty('--android-inset-top', Math.max(0, Number(topPx) || 0) + 'px');
        document.documentElement.style.setProperty('--android-inset-bottom', Math.max(0, Number(bottomPx) || 0) + 'px');
      }} catch (_e) {{}}
    }};

    /* Native Android TextToSpeech Polyfill for WebView (where window.speechSynthesis is absent) */
    if (window.OpenUNative && typeof window.OpenUNative.speak === 'function') {{
      var nativeUtterances = Object.create(null);
      var nativeUttSeq = 0;
      var nativeSpeaking = false;

      window.__openuNativeTtsEvent = function (uttId, evtType) {{
        var u = nativeUtterances[uttId];
        if (evtType === 'start') {{
          nativeSpeaking = true;
          if (u && typeof u.onstart === 'function') try {{ u.onstart({{ type: 'start', utterance: u }}); }} catch (_e) {{}}
        }} else if (evtType === 'end' || evtType === 'error') {{
          nativeSpeaking = false;
          delete nativeUtterances[uttId];
          if (u) {{
            var cb = evtType === 'error' ? u.onerror : u.onend;
            if (typeof cb === 'function') try {{ cb({{ type: evtType, utterance: u }}); }} catch (_e2) {{}}
          }}
        }}
      }};

      if (typeof window.SpeechSynthesisUtterance !== 'function') {{
        window.SpeechSynthesisUtterance = function (text) {{
          this.text = String(text || '');
          this.lang = 'he-IL';
          this.rate = 1.0;
          this.pitch = 1.0;
          this.volume = 1.0;
          this.voice = null;
          this.onstart = null;
          this.onend = null;
          this.onerror = null;
        }};
      }}

      var syntheticVoices = [
        {{ name: 'Android Hebrew Female (Avital)', lang: 'he-IL', localService: true, default: true, voiceURI: 'android-he-f' }},
        {{ name: 'Android Hebrew Male (Yair)', lang: 'he-IL', localService: true, default: false, voiceURI: 'android-he-m' }}
      ];

      var nativeSynth = {{
        get speaking() {{ return nativeSpeaking; }},
        get pending() {{ return false; }},
        get paused() {{ return false; }},
        onvoiceschanged: null,
        getVoices: function () {{ return syntheticVoices.slice(); }},
        cancel: function () {{
          nativeSpeaking = false;
          nativeUtterances = Object.create(null);
          try {{ window.OpenUNative.stopSpeaking(); }} catch (_e) {{}}
        }},
        pause: function () {{ this.cancel(); }},
        resume: function () {{}},
        speak: function (utt) {{
          if (!utt || !utt.text) return;
          var id = 'nu_' + (++nativeUttSeq);
          nativeUtterances[id] = utt;
          var rate = Math.max(0.65, Math.min(1.5, Number(utt.rate) || 1.0));
          var pitch = Math.max(0.75, Math.min(1.3, Number(utt.pitch) || 1.0));
          try {{
            window.OpenUNative.speak(id, String(utt.text), rate, pitch);
          }} catch (_e) {{
            window.__openuNativeTtsEvent(id, 'error');
          }}
        }},
        addEventListener: function () {{}},
        removeEventListener: function () {{}}
      }};

      try {{
        Object.defineProperty(window, 'speechSynthesis', {{
          configurable: true,
          get: function () {{ return nativeSynth; }}
        }});
      }} catch (_e) {{
        window.speechSynthesis = nativeSynth;
      }}
    }}
  }})();
  </script>

  <script id="w10-compressed-bundles" type="application/json">{bundles_json_str}</script>
  <script id="w10-compressed-modules" type="text/plain">{comp_mods_b64}</script>

  <script>
  (function () {{
    'use strict';
    var W8 = window.OpenU.Wave8;
    var W9 = window.OpenU.Wave9;
    var W10 = window.OpenU.Wave10;
    var W11 = window.OpenU.Wave11;
    var Bus = window.OpenU.EventBus;

    var splash = document.getElementById('w8-boot-splash');
    var bootStatus = document.getElementById('w8-boot-status');
    var bootFill = document.getElementById('w8-boot-fill');
    var backdropRoot = document.getElementById('w8-world-backdrop');
    var mapRoot = document.getElementById('w8-map-root');
    var settingsSlot = document.getElementById('w9-topbar-settings-slot');
    var overlay = document.getElementById('w8-stage-overlay');
    var stageTitle = document.getElementById('w8-stage-title');
    var stageBody = document.getElementById('w8-stage-body');
    var stageXp = document.getElementById('w8-stage-xp');
    var closeBtn = document.getElementById('w8-stage-close');

    var activeCleanup = null;
    var subchaptersIndex = Object.create(null);
    var subchaptersOrder = [];
    var decoded = Object.create(null);
    var currentActiveNode = '1.1';

    var CHAPTER_META = [
      {{ num: 1, title: 'מבוא למערכות הפעלה, מכונה מורחבת וקריאות מערכת', firstNode: '1.1', file: 'ch01_kinetic_720p.mp4' }},
      {{ num: 2, title: 'תהליכים (Processes), תהליכונים, סנכרון ותזמון', firstNode: '2.1', file: 'ch02_kinetic_720p.mp4' }},
      {{ num: 3, title: 'ניהול זיכרון, דפדוף (Paging), TLB וזיכרון וירטואלי', firstNode: '3.1', file: 'ch03_kinetic_720p.mp4' }},
      {{ num: 4, title: 'מערכות קבצים, i-nodes, ספריות ויומנים', firstNode: '4.1', file: 'ch04_kinetic_720p.mp4' }},
      {{ num: 5, title: 'קלט/פלט (I/O), בקרי DMA, דיסקים ו-RAID', firstNode: '5.1', file: 'ch05_kinetic_720p.mp4' }},
      {{ num: 6, title: 'קיפאון (Deadlocks), תנאי קופמן ואלגוריתם הבנקאי', firstNode: '6.1', file: 'ch06_kinetic_720p.mp4' }},
      {{ num: 7, title: 'וירטואליזציה, היפרבייזור (VMM) וענן מודרני', firstNode: '7.1', file: 'ch07_kinetic_720p.mp4' }},
      {{ num: 8, title: 'מערכות מרובות מעבדים (UMA/NUMA, MESI וריבוי ליבות)', firstNode: '8.1.1', file: 'ch08_kinetic_720p.mp4' }},
      {{ num: 9, title: 'הגנה ואבטחת מערכות הפעלה (ACL, Capabilities)', firstNode: '9.2', file: 'ch09_kinetic_720p.mp4' }},
      {{ num: 10, title: 'לינוקס, ליבת xv6, קונטיינרים (Docker) וסיכום', firstNode: '10.1', file: 'ch10_kinetic_720p.mp4' }}
    ];

    function haptic(style) {{
      try {{
        if (window.OpenUNative && typeof window.OpenUNative.haptic === 'function') {{
          window.OpenUNative.haptic(style || 'light');
        }}
      }} catch (_e) {{}}
    }}

    function escHtml(s) {{
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }}

    function setBootProgress(pct, msg) {{
      if (bootFill) bootFill.style.width = pct + '%';
      if (bootStatus && msg) bootStatus.textContent = msg;
    }}

    function b64ToBytes(b64) {{
      var bin = atob(b64), bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return bytes;
    }}

    async function gunzipJson(b64) {{
      var ds = new DecompressionStream('gzip');
      return JSON.parse(await new Response(new Blob([b64ToBytes(b64)]).stream().pipeThrough(ds)).text());
    }}

    function stripInlineSpanTags(s) {{
      if (typeof s !== 'string' || s.indexOf('<span') === -1) return s;
      return s.replace(/<span\\b[^>]*>([\\s\\S]*?)<\\/span>/gi, '$1');
    }}

    function sanitizeSubchapterTitles(sub) {{
      if (!sub || typeof sub !== 'object') return sub;
      if (Array.isArray(sub.topics)) {{
        sub.topics.forEach(function (t) {{
          if (t && typeof t.title === 'string') t.title = stripInlineSpanTags(t.title);
        }});
      }}
      return sub;
    }}

    function indexDialogues(bundle) {{
      if (!bundle) return;
      var subs = bundle.subchapters || (Array.isArray(bundle) ? bundle : []);
      if (Array.isArray(subs)) {{
        subs.forEach(function (s) {{
          if (s && s.subchapterId) {{
            sanitizeSubchapterTitles(s);
            var k = String(s.subchapterId);
            if (!subchaptersIndex[k]) subchaptersOrder.push(k);
            subchaptersIndex[k] = s;
          }}
        }});
      }} else if (subs && typeof subs === 'object') {{
        Object.keys(subs).forEach(function (k) {{
          sanitizeSubchapterTitles(subs[k]);
          if (!subchaptersIndex[k]) subchaptersOrder.push(k);
          subchaptersIndex[k] = subs[k];
        }});
      }}
    }}

    function refreshXpBadge() {{
      if (!stageXp) return;
      var st = W8.Databases && typeof W8.Databases.getState === 'function' ? W8.Databases.getState() : null;
      stageXp.textContent = '⚡ ' + ((st && st.economy && st.economy.xp) || 0) + ' XP';
    }}

    function stopAllSpeech() {{
      try {{ if (W10.StudioHumanVoicesV102 && W10.StudioHumanVoicesV102.stop) W10.StudioHumanVoicesV102.stop(); }} catch (_e) {{}}
      try {{ if (W9.StudioAudioAndVoices10x && W9.StudioAudioAndVoices10x.stopSpeaking) W9.StudioAudioAndVoices10x.stopSpeaking(); }} catch (_e2) {{}}
      try {{ if (window.speechSynthesis && window.speechSynthesis.cancel) window.speechSynthesis.cancel(); }} catch (_e3) {{}}
    }}

    function closeStage() {{
      if (typeof activeCleanup === 'function') {{
        try {{ activeCleanup(); }} catch (_e) {{}}
        activeCleanup = null;
      }}
      stageBody.querySelectorAll('video').forEach(function (v) {{
        try {{ v.pause(); v.removeAttribute('src'); v.load(); }} catch (_e) {{}}
      }});
      stageBody.innerHTML = '';
      overlay.classList.remove('open');
      stopAllSpeech();
    }}

    function formatSafeTitleHtml(raw) {{
      var s = String(raw || 'OpenU Quest 20594');
      var placeholders = [];
      s = s.replace(/<span\\s+dir="ltr"[^>]*>([\\s\\S]*?)<\\/span>/gi, function (_m, inner) {{
        var idx = placeholders.length;
        placeholders.push(inner.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'));
        return '___LTR_' + idx + '___';
      }});
      s = s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      for (var i = 0; i < placeholders.length; i++) {{
        s = s.replace('___LTR_' + i + '___', '<span dir="ltr" style="unicode-bidi:isolate;">' + placeholders[i] + '</span>');
      }}
      return s;
    }}

    var isOpeningNode = false;
    function openStage(title, mountFn, cleanupFn) {{
      closeStage();
      stageTitle.innerHTML = formatSafeTitleHtml(title);
      refreshXpBadge();
      overlay.classList.add('open');
      stageBody.scrollTop = 0;
      activeCleanup = cleanupFn || null;
      try {{
        mountFn(stageBody);
      }} catch (_e) {{
        if (typeof console !== 'undefined' && console.error) console.error('[OpenU Stage Error]', _e);
        stageBody.innerHTML = '<div style="padding:24px;text-align:center;"><h3>שחזור מסך אוטומטי</h3><p>ניתן לחזור למפה ולבחור שלב אחר.</p></div>';
      }}
    }}

    function openCodeLabs(initialChapter) {{
      openStage('מעבדות קוד C / POSIX / xv6 (24 אתגרים)', function (el) {{
        if (W10.TapToCodePosixXv6 && typeof W10.TapToCodePosixXv6.mount === 'function') {{
          W10.TapToCodePosixXv6.mount(el, {{
            bundle: decoded.w10_05_codingLabs24,
            chapterId: initialChapter || undefined
          }});
        }}
      }}, function () {{
        if (W10.TapToCodePosixXv6 && typeof W10.TapToCodePosixXv6.cleanup === 'function') {{
          W10.TapToCodePosixXv6.cleanup();
        }}
      }});
    }}

    function renderMaayanVideoPlayer(container, initialChapter) {{
      var activeCh = Math.max(1, Math.min(10, Number(initialChapter) || 1));
      var meta = CHAPTER_META[activeCh - 1];

      container.innerHTML =
        '<div style="max-width:820px;margin:0 auto;">' +
          '<div class="v11-drawer-panel" style="margin-bottom:14px;">' +
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:10px;">' +
              '<div>' +
                '<div style="font-size:12px;font-weight:800;color:#2563eb;">🎬 סרטוני אנימציה קינטיים 720p (v2) — מעיין</div>' +
                '<h3 id="v11-vid-heading" style="margin:3px 0 0;font-size:16px;font-weight:900;color:#0f172a;">פרק ' + meta.num + ': ' + escHtml(meta.title) + '</h3>' +
              '</div>' +
              '<div style="display:flex;gap:5px;flex-wrap:wrap;" id="v11-vid-speeds">' +
                '<button type="button" class="v11-pill-btn" data-spd="0.75">0.75x</button>' +
                '<button type="button" class="v11-pill-btn active" data-spd="1">1.0x</button>' +
                '<button type="button" class="v11-pill-btn" data-spd="1.25">1.25x</button>' +
                '<button type="button" class="v11-pill-btn" data-spd="1.5">1.5x</button>' +
              '</div>' +
            '</div>' +
            '<div class="v11-video-box">' +
              '<video id="v11-kinetic-video" controls playsinline preload="metadata" src="./videos/' + meta.file + '"></video>' +
            '</div>' +
            '<div id="v11-vid-fallback" style="display:none;margin-top:8px;padding:10px;border-radius:10px;background:#fef3c7;color:#92400e;font-size:12.5px;font-weight:700;">' +
              'קובץ הווידאו החיצוני (<span dir="ltr">' + meta.file + '</span>) זמין אוטומטית בגרסת Android Studio (תיקיית <span dir="ltr">videos/</span>). ניתן לעבור בינתיים לטאב 304 המיקרו-סרטונים!' +
            '</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">' +
              '<button type="button" id="v11-vid-intro-voice" class="v11-pill-btn">🎙️ השמע הקדמה קולית של מעיין (1.0x)</button>' +
              '<button type="button" id="v11-vid-open-ch" class="v11-pill-btn">📖 עבור לשיעור פרק ' + meta.num + '</button>' +
            '</div>' +
          '</div>' +
          '<div style="font-weight:800;font-size:14px;color:#334155;margin-bottom:6px;">בחר פרק להפעלה (10 סרטוני 720p מוטמעים באפליקציה):</div>' +
          '<div class="v11-video-grid" id="v11-vid-grid">' +
            CHAPTER_META.map(function (c) {{
              return '<button type="button" class="v11-ch-card' + (c.num === activeCh ? ' active' : '') + '" data-ch="' + c.num + '">' +
                '<div style="font-size:12px;font-weight:800;color:#2563eb;">פרק ' + c.num + ' • 720p</div>' +
                '<div style="font-size:13px;font-weight:800;color:#0f172a;margin-top:3px;line-height:1.35;">' + escHtml(c.title) + '</div>' +
              '</button>';
            }}).join('') +
          '</div>' +
        '</div>';

      var videoEl = container.querySelector('#v11-kinetic-video');
      var headingEl = container.querySelector('#v11-vid-heading');
      var fbEl = container.querySelector('#v11-vid-fallback');
      var openChBtn = container.querySelector('#v11-vid-open-ch');

      if (videoEl) {{
        videoEl.addEventListener('error', function () {{
          if (fbEl) fbEl.style.display = 'block';
        }});
        videoEl.addEventListener('loadedmetadata', function () {{
          if (fbEl) fbEl.style.display = 'none';
        }});
      }}

      container.querySelectorAll('#v11-vid-speeds [data-spd]').forEach(function (btn) {{
        btn.addEventListener('click', function () {{
          var spd = Number(btn.getAttribute('data-spd')) || 1.0;
          if (videoEl) videoEl.playbackRate = spd;
          container.querySelectorAll('#v11-vid-speeds [data-spd]').forEach(function (b) {{
            b.classList.toggle('active', b === btn);
          }});
        }});
      }});

      container.querySelectorAll('#v11-vid-grid [data-ch]').forEach(function (card) {{
        card.addEventListener('click', function () {{
          var ch = Number(card.getAttribute('data-ch')) || 1;
          activeCh = ch;
          var m = CHAPTER_META[ch - 1];
          if (headingEl) headingEl.textContent = 'פרק ' + m.num + ': ' + m.title;
          if (openChBtn) openChBtn.textContent = '📖 עבור לשיעור פרק ' + m.num;
          if (fbEl) fbEl.style.display = 'none';
          if (videoEl) {{
            videoEl.src = './videos/' + m.file;
            videoEl.load();
            var p = videoEl.play();
            if (p && p.catch) p.catch(function () {{}});
          }}
          container.querySelectorAll('#v11-vid-grid [data-ch]').forEach(function (c2) {{
            c2.classList.toggle('active', Number(c2.getAttribute('data-ch')) === ch);
          }});
          haptic('light');
        }});
      }});

      var introBtn = container.querySelector('#v11-vid-intro-voice');
      if (introBtn) {{
        introBtn.addEventListener('click', function () {{
          if (W10.StudioHumanVoicesV102) {{
            W10.StudioHumanVoicesV102.playChapterMicroVideo(activeCh);
          }}
        }});
      }}
      if (openChBtn) {{
        openChBtn.addEventListener('click', function () {{
          openNode(CHAPTER_META[activeCh - 1].firstNode);
        }});
      }}
    }}

    function openVideosHub() {{
      var chMatch = String(currentActiveNode || '1.1').match(/^(\\d+)/);
      var chNum = chMatch ? parseInt(chMatch[1], 10) : 1;
      var innerCleanup = null;

      openStage('תיאטרון הסרטונים — 10 פרקי 720p + 304 מיקרו-סרטונים', function (el) {{
        el.innerHTML =
          '<div class="v11-tabs" role="tablist">' +
            '<button type="button" class="v11-tab-btn active" data-vtab="kinetic">🎥 סרטוני מעיין 720p (10 פרקים)</button>' +
            '<button type="button" class="v11-tab-btn" data-vtab="reels">📱 304 מיקרו-סרטוני תרגול</button>' +
          '</div>' +
          '<div id="v11-videos-slot"></div>';

        var slot = el.querySelector('#v11-videos-slot');
        function showTab(tab) {{
          if (typeof innerCleanup === 'function') {{ try {{ innerCleanup(); }} catch (_e) {{}} innerCleanup = null; }}
          slot.querySelectorAll('video').forEach(function (v) {{ try {{ v.pause(); }} catch (_e) {{}} }});
          slot.innerHTML = '';
          el.querySelectorAll('[data-vtab]').forEach(function (b) {{
            b.classList.toggle('active', b.getAttribute('data-vtab') === tab);
          }});
          if (tab === 'kinetic') {{
            renderMaayanVideoPlayer(slot, chNum);
          }} else if (W9.MicroVideosFactoryV9 && typeof W9.MicroVideosFactoryV9.mount === 'function') {{
            W9.MicroVideosFactoryV9.mount(slot, {{ mode: 'reels', subchapterId: currentActiveNode }});
            innerCleanup = function () {{
              if (W9.MicroVideosFactoryV9.cleanup) W9.MicroVideosFactoryV9.cleanup();
            }};
          }}
        }}
        el.querySelectorAll('[data-vtab]').forEach(function (b) {{
          b.addEventListener('click', function () {{ showTab(b.getAttribute('data-vtab')); }});
        }});
        showTab('kinetic');
      }}, function () {{
        if (typeof innerCleanup === 'function') {{ try {{ innerCleanup(); }} catch (_e) {{}} innerCleanup = null; }}
      }});
    }}

    function openAudioHub() {{
      var innerCleanup = null;
      openStage('אולפן 40 הקולות הטבעיים (1.0x) ומיקסר השמע', function (el) {{
        var nativeBadge = (window.OpenUNative && typeof window.OpenUNative.isTtsReady === 'function' && window.OpenUNative.isTtsReady())
          ? '🟢 מנוע דיבור עברי מובנה באנדרואיד (Android Native TTS) פעיל בנוסף ל-40 הקולות האנושיים!'
          : '🎙️ 40 קולות טבעיים מוטמעים (1.0x אופליין) + תמיכה ב-Gemini Flash TTS אופציונלי';

        el.innerHTML =
          '<div style="max-width:720px;margin:0 auto 10px;padding:9px 14px;border-radius:12px;background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;font-size:12.5px;font-weight:700;text-align:center;">' + nativeBadge + '</div>' +
          '<div class="v11-tabs" role="tablist">' +
            '<button type="button" class="v11-tab-btn active" data-atab="v105">🎙️ אולפן 40 הקולות הטבעיים (v10.5)</button>' +
            '<button type="button" class="v11-tab-btn" data-atab="mixer">🎛️ מיקסר, מנגינות ומילון הגייה</button>' +
          '</div>' +
          '<div id="v11-audio-slot"></div>';

        var slot = el.querySelector('#v11-audio-slot');
        function showTab(tab) {{
          if (typeof innerCleanup === 'function') {{ try {{ innerCleanup(); }} catch (_e) {{}} innerCleanup = null; }}
          slot.innerHTML = '';
          el.querySelectorAll('[data-atab]').forEach(function (b) {{
            b.classList.toggle('active', b.getAttribute('data-atab') === tab);
          }});
          if (tab === 'v105' && W10.StudioHumanVoicesV102 && typeof W10.StudioHumanVoicesV102.mount === 'function') {{
            W10.StudioHumanVoicesV102.mount(slot);
            innerCleanup = function () {{ if (W10.StudioHumanVoicesV102.cleanup) W10.StudioHumanVoicesV102.cleanup(); }};
          }} else if (W9.StudioAudioAndVoices10x && typeof W9.StudioAudioAndVoices10x.mount === 'function') {{
            W9.StudioAudioAndVoices10x.mount(slot, {{}});
          }}
        }}
        el.querySelectorAll('[data-atab]').forEach(function (b) {{
          b.addEventListener('click', function () {{ showTab(b.getAttribute('data-atab')); }});
        }});
        showTab('v105');
      }}, function () {{
        if (typeof innerCleanup === 'function') {{ try {{ innerCleanup(); }} catch (_e) {{}} innerCleanup = null; }}
      }});
    }}

    function openCoachHub() {{
      var innerCleanup = null;
      openStage('מאמן בחינות FSRS-6 ובוחן שאלות פתוחות — 20594', function (el) {{
        el.innerHTML =
          '<div class="v11-tabs" role="tablist">' +
            '<button type="button" class="v11-tab-btn active" data-ctab="coach">🎯 מאמן בחינות ותוכנית לימודים</button>' +
            '<button type="button" class="v11-tab-btn" data-ctab="oral">🤖 בוחן פתוח / בעל-פה (אופליין + AI אופציונלי)</button>' +
          '</div>' +
          '<div id="v11-coach-slot"></div>';

        var slot = el.querySelector('#v11-coach-slot');
        function showTab(tab) {{
          if (typeof innerCleanup === 'function') {{ try {{ innerCleanup(); }} catch (_e) {{}} innerCleanup = null; }}
          slot.innerHTML = '';
          el.querySelectorAll('[data-ctab]').forEach(function (b) {{
            b.classList.toggle('active', b.getAttribute('data-ctab') === tab);
          }});
          if (tab === 'coach' && W9.SmartCurriculumAndExamCoach && typeof W9.SmartCurriculumAndExamCoach.mount === 'function') {{
            W9.SmartCurriculumAndExamCoach.mount(slot, {{ courseId: '20594' }});
          }} else if (tab === 'oral' && W10.OptInCloudAI && typeof W10.OptInCloudAI.mount === 'function') {{
            W10.OptInCloudAI.mount(slot, {{ courseId: '20594', subchapterId: currentActiveNode }});
            innerCleanup = function () {{ if (W10.OptInCloudAI.cleanup) W10.OptInCloudAI.cleanup(); }};
          }}
        }}
        el.querySelectorAll('[data-ctab]').forEach(function (b) {{
          b.addEventListener('click', function () {{ showTab(b.getAttribute('data-ctab')); }});
        }});
        showTab('coach');
      }}, function () {{
        if (typeof innerCleanup === 'function') {{ try {{ innerCleanup(); }} catch (_e) {{}} innerCleanup = null; }}
      }});
    }}

    function openLeagueDashboard() {{
      openStage('🏆 ליגה שבועית, מפת שליטה FSRS-6 ודו-קרב Ghost', function (el) {{
        var db = W10.DatabasesAndGhostDuels || W8.Databases;
        var st = (db && typeof db.getState === 'function') ? db.getState() : {{ economy: {{ xp: 0, streak: 1, gems: 50 }}, progress: {{ completedTopics: {{}} }} }};
        var xp = (st && st.economy && st.economy.xp) || 0;
        var streak = (st && st.economy && (st.economy.streakDays || st.economy.streak)) || 1;
        var completedMap = (st && st.progress && (st.progress.completedTopics || st.progress.completedSubchapters)) || {{}};
        var completedCount = Array.isArray(completedMap) ? completedMap.length : Object.keys(completedMap).length;
        var dueCards = (db && typeof db.getDueFsrs6Cards === 'function') ? db.getDueFsrs6Cards() : [];
        var heatmap = (db && typeof db.getMasteryHeatmap === 'function') ? db.getMasteryHeatmap() : [];
        var leaderboard = (db && typeof db.getLeaderboard === 'function') ? db.getLeaderboard() : [];
        var ghosts = (db && typeof db.getGhostOpponents === 'function') ? db.getGhostOpponents() : [];

        var heatByCh = Object.create(null);
        if (Array.isArray(heatmap)) {{
          heatmap.forEach(function (h) {{
            if (h && h.chapter) heatByCh[Number(h.chapter)] = Number(h.masteryPct || h.mastery || 0);
          }});
        }} else if (heatmap && typeof heatmap === 'object') {{
          Object.keys(heatmap).forEach(function (k) {{
            var n = parseInt(k.replace(/\\D/g, ''), 10);
            if (n) heatByCh[n] = Number(heatmap[k].masteryPct || heatmap[k].mastery || heatmap[k] || 0);
          }});
        }}

        var lbRows = (Array.isArray(leaderboard) && leaderboard.length ? leaderboard : [
          {{ rank: 1, nameHe: 'נועה מ. (או"פ ת"א)', xp: Math.max(xp + 420, 1280), tier: 'יהלום' }},
          {{ rank: 2, nameHe: 'עומר ר. (מדמ"ח)', xp: Math.max(xp + 180, 940), tier: 'אמרלד' }},
          {{ rank: 3, nameHe: 'אתה (סטודנט 20594)', xp: xp, isMe: true, tier: 'ליגת קרנל' }},
          {{ rank: 4, nameHe: 'דניאל כ.', xp: Math.max(0, xp - 90), tier: 'זהב' }}
        ]).slice(0, 8);

        el.innerHTML =
          '<div style="max-width:820px;margin:0 auto;">' +
            '<div class="v11-kpi-grid">' +
              '<div class="v11-kpi-card"><div class="v11-kpi-val" style="color:#2563eb;">⚡ ' + xp + '</div><div class="v11-kpi-lbl">סה"כ נקודות XP</div></div>' +
              '<div class="v11-kpi-card"><div class="v11-kpi-val" style="color:#ea580c;">🔥 ' + streak + '</div><div class="v11-kpi-lbl">ימי רצף למידה</div></div>' +
              '<div class="v11-kpi-card"><div class="v11-kpi-val" style="color:#059669;">' + completedCount + '/61</div><div class="v11-kpi-lbl">יחידות שהושלמו</div></div>' +
              '<div class="v11-kpi-card"><div class="v11-kpi-val" style="color:#7c3aed;">🧠 ' + (Array.isArray(dueCards) ? dueCards.length : 0) + '</div><div class="v11-kpi-lbl">כרטיסיות FSRS-6 לחזרה</div></div>' +
            '</div>' +

            '<div class="v11-drawer-panel">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                '<h3 style="margin:0;font-size:16px;font-weight:900;">🗺️ מפת שליטה ב-10 פרקי הקורס (FSRS-6)</h3>' +
                '<button type="button" id="v11-start-fsrs-btn" class="v11-pill-btn active">🧠 התחל תרגול חכם</button>' +
              '</div>' +
              '<div class="v11-heat-grid">' +
                CHAPTER_META.map(function (c) {{
                  var pct = Math.max(0, Math.min(100, Math.round(heatByCh[c.num] || 0)));
                  return '<button type="button" class="v11-heat-cell" data-jump-node="' + c.firstNode + '">' +
                    '<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:800;">' +
                      '<span style="color:#2563eb;">פרק ' + c.num + '</span><span>' + pct + '%</span>' +
                    '</div>' +
                    '<div style="font-size:12px;color:#334155;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escHtml(c.title) + '</div>' +
                    '<div class="v11-bar-bg"><div class="v11-bar-fill" style="width:' + Math.max(4, pct) + '%;"></div></div>' +
                  '</button>';
                }}).join('') +
              '</div>' +
            '</div>' +

            '<div class="v11-drawer-panel">' +
              '<h3 style="margin:0 0 10px;font-size:16px;font-weight:900;">🏆 טבלת הליגה השבועית (100% אופליין + סנכרון אופציונלי)</h3>' +
              lbRows.map(function (r, idx) {{
                var isMe = !!(r.isMe || r.isCurrentUser);
                var name = r.nameHe || r.displayName || r.name || ('סטודנט #' + (idx + 1));
                return '<div class="v11-lb-row' + (isMe ? ' me' : '') + '">' +
                  '<span>' + (idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '#' + (idx + 1)) + ' ' + escHtml(name) + '</span>' +
                  '<span style="color:#1d4ed8;font-weight:900;">' + (r.xp || 0) + ' XP</span>' +
                '</div>';
              }}).join('') +
            '</div>' +

            '<div class="v11-drawer-panel">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                '<div>' +
                  '<h3 style="margin:0;font-size:16px;font-weight:900;">👻 דו-קרב Ghost Replay (' + (Array.isArray(ghosts) ? ghosts.length : 0) + ' יריבים מוכנים)</h3>' +
                  '<div style="font-size:12.5px;color:#475569;margin-top:2px;">התחרה מול שיאי ריצה מוקלטים במבחני 20594 ללא צורך בחיבור רשת.</div>' +
                '</div>' +
                '<button type="button" id="v11-ghost-duel-btn" class="v11-pill-btn active">⚔️ צא לדו-קרב שאלות</button>' +
              '</div>' +
            '</div>' +

            '<div class="v11-drawer-panel" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">' +
              '<div style="font-size:13px;font-weight:700;color:#334155;">💾 גיבוי ושיתוף התקדמות (JSON מאומת):</div>' +
              '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
                '<button type="button" id="v11-export-btn" class="v11-pill-btn">📤 שתף / ייצא גיבוי</button>' +
                '<span id="v11-export-msg" style="font-size:12px;color:#059669;font-weight:700;align-self:center;"></span>' +
              '</div>' +
            '</div>' +
          '</div>';

        el.querySelectorAll('[data-jump-node]').forEach(function (btn) {{
          btn.addEventListener('click', function () {{
            openNode(btn.getAttribute('data-jump-node'));
          }});
        }});
        var fsrsBtn = el.querySelector('#v11-start-fsrs-btn');
        if (fsrsBtn) fsrsBtn.addEventListener('click', function () {{ openCoachHub(); }});
        var ghostBtn = el.querySelector('#v11-ghost-duel-btn');
        if (ghostBtn) ghostBtn.addEventListener('click', function () {{
          openStage('⚔️ דו-קרב שאלות Ghost — מערכות הפעלה 20594', function (target) {{
            if (W9.RuntimeBugfixAndMCQPatch) W9.RuntimeBugfixAndMCQPatch.mount(target, {{ mode: 'practice', subchapterId: currentActiveNode, courseId: '20594', initialTab: 'mcqs' }});
          }});
        }});
        var expBtn = el.querySelector('#v11-export-btn');
        if (expBtn) expBtn.addEventListener('click', function () {{
          var snap = (db && typeof db.exportSnapshot === 'function') ? db.exportSnapshot() : JSON.stringify(st);
          var snapStr = typeof snap === 'string' ? snap : JSON.stringify(snap, null, 2);
          var msgEl = el.querySelector('#v11-export-msg');
          if (window.OpenUNative && typeof window.OpenUNative.shareText === 'function') {{
            window.OpenUNative.shareText('גיבוי התקדמות OpenU Quest 20594', snapStr);
            if (msgEl) msgEl.textContent = '✓ נפתח תפריט השיתוף של אנדרואיד!';
          }} else if (navigator.clipboard && navigator.clipboard.writeText) {{
            navigator.clipboard.writeText(snapStr).then(function () {{
              if (msgEl) msgEl.textContent = '✓ הגיבוי הועתק ללוח!';
            }}).catch(function () {{}});
          }} else {{
            if (msgEl) msgEl.textContent = '✓ גיבוי מוכן (' + snapStr.length + ' תווים)';
          }}
        }});
      }});
    }}

    function openNode(nodeId) {{
      if (isOpeningNode) return;
      isOpeningNode = true;
      try {{
        var id = String(nodeId || '1.1').trim();
        currentActiveNode = id;
        haptic('light');
        var chMatch = id.match(/^(\\d+)/);
        var chNum = chMatch ? Math.max(1, Math.min(10, parseInt(chMatch[1], 10))) : 1;
        if (W8.DynamicWorldBackdrop && typeof W8.DynamicWorldBackdrop.setChapter === 'function') {{
          try {{ W8.DynamicWorldBackdrop.setChapter(chNum); }} catch (_e) {{}}
        }}
        if (/^(\\d+)\\.[EM]$/i.test(id)) {{
          openStage('זירת שאלות ובחינות — פרק ' + chNum, function (el) {{
            if (W9.RuntimeBugfixAndMCQPatch && typeof W9.RuntimeBugfixAndMCQPatch.mount === 'function') {{
              W9.RuntimeBugfixAndMCQPatch.mount(el, {{ mode: 'exam_node', chapterId: chNum, initialTab: 'mcqs', subchapterId: id }});
            }}
          }});
          return;
        }}
        if (/^(\\d+)\\.F$/i.test(id) || /^G(\\d+)$/i.test(id)) {{
          var gid = 'G' + String(chNum).padStart(2, '0');
          var eng = chNum <= 5 ? W8.FlagshipGamesCh1to5 : W8.FlagshipGamesCh6to10;
          openStage('משחק סיום פרק ' + chNum, function (el) {{
            if (eng && typeof eng.mount === 'function') eng.mount(el, {{ gameId: gid, chapterNumber: chNum }});
          }}, function () {{
            if (eng && typeof eng.cleanup === 'function') eng.cleanup();
          }});
          return;
        }}

        var sub = subchaptersIndex[id] || subchaptersIndex['1.1'];
        openStage((sub && sub.title) ? sub.title : ('תת-פרק ' + id), function (el) {{
          /* v11 Lesson Action Strip: Active Discovery + Maayan 720p Video + Voice Intro + Code Lab */
          var adPrompt = (W10.ActiveDiscoveryWidget && typeof W10.ActiveDiscoveryWidget.getPromptForSubchapter === 'function')
            ? W10.ActiveDiscoveryWidget.getPromptForSubchapter(id) : null;
          var hasCodeLab = (chNum === 2 || chNum === 4 || chNum === 10);
          var chMeta = CHAPTER_META[chNum - 1];

          var stripWrap = document.createElement('div');
          stripWrap.innerHTML =
            '<div class="v11-action-strip">' +
              (adPrompt ? '<button type="button" class="v11-pill-btn" data-strip="ad">🔮 גילוי אקטיבי (15 שניות)</button>' : '') +
              '<button type="button" class="v11-pill-btn" data-strip="vid720">🎬 סרטון מעיין 720p (פרק ' + chNum + ')</button>' +
              '<button type="button" class="v11-pill-btn" data-strip="voice">🎙️ תקציר קולי 1.0x</button>' +
              (hasCodeLab ? '<button type="button" class="v11-pill-btn code-pill" data-strip="codelab">💻 מעבדת קוד פרק ' + chNum + '</button>' : '') +
            '</div>' +
            '<div id="v11-lesson-drawer" class="v11-drawer-panel" style="display:none;"></div>';
          el.appendChild(stripWrap);

          var drawer = stripWrap.querySelector('#v11-lesson-drawer');
          var openStripMode = null;

          stripWrap.querySelectorAll('[data-strip]').forEach(function (btn) {{
            btn.addEventListener('click', function () {{
              var mode = btn.getAttribute('data-strip');
              if (mode === 'codelab') {{
                openCodeLabs(chNum);
                return;
              }}
              if (mode === 'voice') {{
                if (W10.StudioHumanVoicesV102) W10.StudioHumanVoicesV102.playChapterIntro(chNum);
                haptic('light');
                return;
              }}
              if (openStripMode === mode) {{
                openStripMode = null;
                drawer.querySelectorAll('video').forEach(function (v) {{ try {{ v.pause(); }} catch (_e) {{}} }});
                drawer.style.display = 'none';
                drawer.innerHTML = '';
                btn.classList.remove('active');
                return;
              }}
              openStripMode = mode;
              stripWrap.querySelectorAll('[data-strip]').forEach(function (b) {{
                b.classList.toggle('active', b === btn);
              }});
              drawer.style.display = 'block';
              drawer.innerHTML = '';
              if (mode === 'ad' && W10.ActiveDiscoveryWidget) {{
                W10.ActiveDiscoveryWidget.mount(drawer, {{ subchapterId: id, prompt: adPrompt }});
              }} else if (mode === 'vid720') {{
                drawer.innerHTML =
                  '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
                    '<strong style="font-size:13.5px;">🎬 סרטון מעיין 720p — פרק ' + chNum + ': ' + escHtml(chMeta.title) + '</strong>' +
                    '<button type="button" class="v11-pill-btn" data-close-drawer="1">✕ סגור</button>' +
                  '</div>' +
                  '<div class="v11-video-box"><video controls playsinline preload="metadata" src="./videos/' + chMeta.file + '"></video></div>';
                var cbtn = drawer.querySelector('[data-close-drawer]');
                if (cbtn) cbtn.addEventListener('click', function () {{
                  openStripMode = null;
                  drawer.querySelectorAll('video').forEach(function (v) {{ try {{ v.pause(); }} catch (_e) {{}} }});
                  drawer.style.display = 'none';
                  drawer.innerHTML = '';
                  btn.classList.remove('active');
                }});
              }}
            }});
          }});

          var feedHost = document.createElement('div');
          el.appendChild(feedHost);
          if (W8.DialogueFeedPlayer && typeof W8.DialogueFeedPlayer.mount === 'function') {{
            var inst = W8.DialogueFeedPlayer.mount(feedHost, {{
              subchapter: sub,
              subchapterId: id,
              onTopicComplete: function (ev) {{
                if (W8.Databases && typeof W8.Databases.recordTopicCompleted === 'function') {{
                  W8.Databases.recordTopicCompleted(id, (ev && ev.topicId) || ('sub_' + id), '20594');
                }}
                haptic('success');
                refreshXpBadge();
              }},
              onExit: function () {{ closeStage(); }}
            }});
            activeCleanup = function () {{
              if (W10.ActiveDiscoveryWidget && W10.ActiveDiscoveryWidget.cleanup) try {{ W10.ActiveDiscoveryWidget.cleanup(); }} catch (_e) {{}}
              if (inst && typeof inst.cleanup === 'function') inst.cleanup();
            }};
          }}
        }});
      }} finally {{
        isOpeningNode = false;
      }}
    }}

    /* Android System Back Button / Predictive Back Handler */
    window.OpenU.handleNativeBack = function () {{
      try {{
        if (document.fullscreenElement && document.exitFullscreen) {{
          document.exitFullscreen().catch(function () {{}});
          return true;
        }}
      }} catch (_e) {{}}
      try {{
        var openDrawerEl = document.querySelector('.ou-w9-settings-drawer.open, #ou-w9-settings-drawer.open');
        if (openDrawerEl && W9.SettingsAndModesHub && typeof W9.SettingsAndModesHub.closeDrawer === 'function') {{
          W9.SettingsAndModesHub.closeDrawer();
          return true;
        }}
      }} catch (_e2) {{}}
      if (overlay && overlay.classList.contains('open')) {{
        closeStage();
        return true;
      }}
      return false;
    }};

    window.OpenU.openNode = openNode;
    window.OpenU.closeStage = closeStage;

    async function loadCompressedModules() {{
      var el = document.getElementById('w10-compressed-modules');
      var ds = new DecompressionStream('gzip');
      var jsText = await new Response(new Blob([b64ToBytes(el.textContent.trim())]).stream().pipeThrough(ds)).text();
      var s = document.createElement('script');
      s.type = 'text/javascript';
      s.textContent = jsText;
      document.head.appendChild(s);
    }}

    async function bootstrap() {{
      try {{
        setBootProgress(10, 'טוען 28 מנועי ליבה (v8.2 + גל 9 + גל 10 + קולות v10.5 + ליטוש)...');
        await loadCompressedModules();
        var rawMap = JSON.parse(document.getElementById('w10-compressed-bundles').textContent || '{{}}');
        var keys = Object.keys(rawMap);
        var loadedCount = 0;
        var batchSize = 6;
        for (var i = 0; i < keys.length; i += batchSize) {{
          var slice = keys.slice(i, i + batchSize);
          await Promise.all(slice.map(async function (k) {{
            decoded[k] = await gunzipJson(rawMap[k]);
            loadedCount++;
            setBootProgress(16 + Math.round((loadedCount / keys.length) * 62), 'נטען מאגר ' + loadedCount + ' מתוך ' + keys.length + '...');
          }}));
        }}

        window.__W8_03_ATLAS__ = decoded.castAtlas;
        window.OpenU_W9_04_ATLAS = decoded.w9_04_cast91;
        W8.MasterQuestionsBundle = decoded.questions36;
        W9.PolishedDialoguesBundle = decoded.w9_03_dialogues;
        W10.QuestionsV10Canonical = decoded.w10_02_questionsV10;
        W10.ActiveDiscovery65 = decoded.w10_04_activeDiscovery65;
        W10.CodingLabs24 = decoded.w10_05_codingLabs24;
        W10.NaturalVoices40Bank = decoded.w10_5_naturalVoices40;

        indexDialogues(decoded.dialoguesCh1to5);
        indexDialogues(decoded.dialoguesCh6to10);

        if (W9.SettingsAndModesHub && typeof W9.SettingsAndModesHub.init === 'function') try {{ W9.SettingsAndModesHub.init({{ eventBus: Bus, schema: decoded.w9_06_settings }}); }} catch (_e) {{}}
        if (W8.Databases) W8.Databases.init({{ eventBus: Bus }});
        if (W10.DatabasesAndGhostDuels && typeof W10.DatabasesAndGhostDuels.init === 'function') try {{ W10.DatabasesAndGhostDuels.init({{ eventBus: Bus }}); }} catch (_e) {{}}
        if (W10.FSRS6Engine && typeof W10.FSRS6Engine.loadOrMigrateState === 'function') try {{ W10.FSRS6Engine.loadOrMigrateState(); }} catch (_e) {{}}
        if (W8.AudioVoiceAndMusic) W8.AudioVoiceAndMusic.init({{ eventBus: Bus }});
        if (W8.NanoBananaCastStudio) await W8.NanoBananaCastStudio.init({{ atlas: decoded.castAtlas }});
        if (W8.DynamicWorldBackdrop) {{
          W8.DynamicWorldBackdrop.init({{ atlas: decoded.bgAtlas }});
          if (typeof W8.DynamicWorldBackdrop.mount === 'function' && backdropRoot) try {{ W8.DynamicWorldBackdrop.mount(backdropRoot, {{ chapterNumber: 1, mode: 'day' }}); }} catch (_e) {{}}
        }}
        if (W8.AnimatedVideoClipsStudio) W8.AnimatedVideoClipsStudio.init({{ clipsLibrary: decoded.clipsLib }});
        if (W8.InteractiveSimsMaster) W8.InteractiveSimsMaster.init({{ maayanGuides: decoded.simGuides }});
        if (W8.PedagogyAndQuestions) W8.PedagogyAndQuestions.init({{ bundle: decoded.questions36, eventBus: Bus }});
        if (W8.FlagshipGamesCh1to5) W8.FlagshipGamesCh1to5.init({{ eventBus: Bus }});
        if (W8.FlagshipGamesCh6to10) W8.FlagshipGamesCh6to10.init({{ eventBus: Bus }});
        if (W8.DialogueFeedPlayer) W8.DialogueFeedPlayer.init({{ eventBus: Bus }});

        if (W9.AcademicAccuracyAuditor && typeof W9.AcademicAccuracyAuditor.init === 'function') try {{ W9.AcademicAccuracyAuditor.init({{ eventBus: Bus, bundle: decoded.w9_02_patches }}); }} catch (_e) {{}}
        if (W9.DialogueFlowAndPronunciation && typeof W9.DialogueFlowAndPronunciation.init === 'function') try {{ W9.DialogueFlowAndPronunciation.init({{ eventBus: Bus, bundle: decoded.w9_03_dialogues }}); }} catch (_e) {{}}
        if (W9.RuntimeBugfixAndMCQPatch && typeof W9.RuntimeBugfixAndMCQPatch.init === 'function') try {{ W9.RuntimeBugfixAndMCQPatch.init({{ eventBus: Bus, questionsBundle: decoded.questions36 }}); }} catch (_e) {{}}
        if (W9.CastBubblesAndUnitButtons && typeof W9.CastBubblesAndUnitButtons.init === 'function') try {{ W9.CastBubblesAndUnitButtons.init({{ w9Atlas: decoded.w9_04_cast91, EventBus: Bus, eventBus: Bus }}); }} catch (_e) {{}}
        if (W9.StudioAudioAndVoices10x && typeof W9.StudioAudioAndVoices10x.init === 'function') try {{ W9.StudioAudioAndVoices10x.init({{ eventBus: Bus, bundle: decoded.w9_05_audio }}); }} catch (_e) {{}}

        /* Wire v10.5 40 Natural 1.0x Voices AFTER W9 StudioAudioAndVoices10x so speak() is patched cleanly */
        if (W10.StudioHumanVoicesV102 && typeof W10.StudioHumanVoicesV102.init === 'function') {{
          try {{ W10.StudioHumanVoicesV102.init({{ humanVoicesBank: decoded.w10_5_naturalVoices40 }}); }} catch (_e) {{}}
        }}
        if (W10.OpusAudioPlayer && typeof W10.OpusAudioPlayer.init === 'function') try {{ W10.OpusAudioPlayer.init({{ eventBus: Bus, catalog: decoded.w10_03_audioV10 }}); }} catch (_e) {{}}
        if (W9.MicroVideosFactoryV9 && typeof W9.MicroVideosFactoryV9.init === 'function') {{
          try {{
            if (W9.MicroVideosFactoryV9.loadBundle) W9.MicroVideosFactoryV9.loadBundle(decoded.w9_07_microvideos);
            W9.MicroVideosFactoryV9.init({{ eventBus: Bus, bundle: decoded.w9_07_microvideos }});
          }} catch (_e) {{}}
        }}
        if (W9.SmartCurriculumAndExamCoach && typeof W9.SmartCurriculumAndExamCoach.init === 'function') {{
          try {{ W9.SmartCurriculumAndExamCoach.init({{ eventBus: Bus, bundle: decoded.w9_09_coach, questionsBank: (decoded.questions36 && decoded.questions36.osQuestionsBank) || [] }}); }} catch (_e) {{}}
        }}
        if (W10.ActiveDiscoveryWidget && typeof W10.ActiveDiscoveryWidget.init === 'function') {{
          try {{ W10.ActiveDiscoveryWidget.init({{ activeDiscoveryBundle: decoded.w10_04_activeDiscovery65 }}); }} catch (_e) {{}}
        }}
        if (W10.TapToCodePosixXv6 && typeof W10.TapToCodePosixXv6.init === 'function') {{
          try {{ W10.TapToCodePosixXv6.init({{ eventBus: Bus, bundle: decoded.w10_05_codingLabs24 }}); }} catch (_e) {{}}
        }}
        if (W10.OptInCloudAI && typeof W10.OptInCloudAI.init === 'function') {{
          try {{ W10.OptInCloudAI.init({{ eventBus: Bus }}); }} catch (_e) {{}}
        }}

        if (W8.CoreShellAndMap) {{
          W8.CoreShellAndMap.init({{ courseId: '20594', activeNodeId: '1.1', stats: {{}} }});
          W8.CoreShellAndMap.mount(mapRoot, {{}});
        }}
        if (W9.PathWorldsAndSimPolish && typeof W9.PathWorldsAndSimPolish.mount === 'function') try {{ W9.PathWorldsAndSimPolish.mount(document.body, {{}}); }} catch (_e) {{}}
        if (W9.SettingsAndModesHub && typeof W9.SettingsAndModesHub.mount === 'function' && settingsSlot) try {{ W9.SettingsAndModesHub.mount(settingsSlot, {{ showQuickDock: false }}); }} catch (_e) {{}}

        /* Mount v10.3 Ultra-Polish Animations & Duolingo Game Juice */
        if (W10.UltraPolishAnimationsAndGames && typeof W10.UltraPolishAnimationsAndGames.init === 'function') {{
          try {{
            W10.UltraPolishAnimationsAndGames.init({{ eventBus: Bus }});
            if (typeof W10.UltraPolishAnimationsAndGames.mount === 'function') {{
              W10.UltraPolishAnimationsAndGames.mount(document.body, {{}});
            }}
          }} catch (_e) {{}}
        }}

        Bus.on('node:open', function (p) {{
          openNode((p && (p.nodeId || p.subchapterId || p.id)) || (typeof p === 'string' ? p : '1.1'));
        }});
        Bus.on('mcq:validated', function (p) {{
          haptic(p && p.correct ? 'success' : 'error');
          refreshXpBadge();
        }});
        Bus.on('game:score', function () {{
          haptic('medium');
          refreshXpBadge();
        }});

        if (mapRoot) {{
          mapRoot.addEventListener('click', function (ev) {{
            if (ev.target && ev.target.closest && ev.target.closest('.w8-node-btn, .w8-preview-link, .w8-node-preview-btn, a')) return;
            var anchor = ev.target && ev.target.closest ? ev.target.closest('.w8-node-anchor[data-node-id]') : null;
            if (anchor) {{
              var nid = anchor.getAttribute('data-node-id');
              if (nid) openNode(nid);
            }}
          }});
        }}
        closeBtn.addEventListener('click', closeStage);

        document.getElementById('w8-quick-dock').addEventListener('click', function (e) {{
          var btn = e.target && e.target.closest ? e.target.closest('button[data-dock]') : null;
          if (!btn) return;
          var act = btn.getAttribute('data-dock');
          haptic('light');
          if (act === 'continue') openNode(currentActiveNode || '1.1');
          else if (act === 'codelabs') openCodeLabs();
          else if (act === 'coach') openCoachHub();
          else if (act === 'exams') openStage('שאלות אמריקאיות ו-36 מועדי בחינות', function (el) {{
            if (W9.RuntimeBugfixAndMCQPatch) W9.RuntimeBugfixAndMCQPatch.mount(el, {{ mode: 'practice', subchapterId: currentActiveNode, courseId: '20594', initialTab: 'mcqs' }});
          }});
          else if (act === 'videos') openVideosHub();
          else if (act === 'audio') openAudioHub();
          else if (act === 'settings') {{
            if (W9.SettingsAndModesHub && W9.SettingsAndModesHub.openDrawer) W9.SettingsAndModesHub.openDrawer();
            else openStage('הגדרות', function (el) {{ if (W9.SettingsAndModesHub) W9.SettingsAndModesHub.mount(el, {{ inline: true }}); }});
          }}
          else if (act === 'league') openLeagueDashboard();
        }});

        W10.FinalRelease20594 = {{
          version: '11.0.0-UNIFIED-ANDROID',
          zeroLocalModels: true,
          subchapters: Object.keys(subchaptersIndex).length,
          modulesCount: 28,
          bundlesCount: keys.length,
          kineticVideosCount: 10,
          naturalVoicesCount: 40,
          nativeAndroid: !!(window.OpenUNative)
        }};
        W11.UnifiedApp = W10.FinalRelease20594;

        setBootProgress(100, 'מוכן ללמידה!');
        console.log('[OpenU Boot] READY v11.0 subchapters=' + Object.keys(subchaptersIndex).length + ' nodes=' + document.querySelectorAll('.w8-node-anchor').length);
        setTimeout(function () {{ splash.classList.add('hidden'); }}, 160);
      }} catch (err) {{
        if (typeof console !== 'undefined' && console.error) console.error('[OpenU Boot Error]', err);
        setBootProgress(100, 'שגיאת טעינה: ' + (err && err.message ? err.message : String(err)));
      }}
    }}

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootstrap);
    else bootstrap();
  }})();
  </script>
</body>
</html>
"""


def main():
    print("=== OpenU Quest OS 20594 v11.0-UNIFIED Builder ===", flush=True)

    v101_zip = find_existing([
        PROD_DIR / "OpenU_Quest_OS20594_v10_1_FINAL_Offline_App_HTML.zip",
        ARCHIVE_DIR / "Archive-v10.1-to-v10.5-Superseded-2026-12-02" / "OpenU_Quest_OS20594_v10_1_FINAL_Offline_App_HTML.zip",
    ])
    v105_html = find_existing([
        PROD_DIR / "OpenU_Quest_v10_5_Natural_1x_Voice_Studio.html",
        ARCHIVE_DIR / "Archive-v10.1-to-v10.5-Superseded-2026-12-02" / "OpenU_Quest_v10_5_Natural_1x_Voice_Studio.html",
    ])
    w103_polish = find_existing([
        ARCHIVE_DIR / "Archive-v10.0-to-v10.3-Superseded-Files-2026-11-30" / "w10_3_ultra_polish_animations_and_games.module.js",
    ])
    videos_src_dir = find_existing([
        PROD_DIR / "Maayan_Kinetic_720p_Animations_v2_Ch01_to_Ch10",
        ARCHIVE_DIR / "Archive-v10.1-to-v10.5-Superseded-2026-12-02" / "Maayan_Kinetic_720p_Animations_v2_Ch01_to_Ch10",
    ])

    # 1. Extract v10.1 base bundles & modules
    with zipfile.ZipFile(v101_zip, "r") as zf:
        base_html = zf.read("OpenU_Quest_OS20594_v10_1_FINAL_Offline_App.html").decode("utf-8")

    m_bundles = re.search(r'<script[^>]+id="w10-compressed-bundles"[^>]*>([\s\S]*?)</script>', base_html)
    m_modules = re.search(r'<script[^>]+id="w10-compressed-modules"[^>]*>([\s\S]*?)</script>', base_html)
    if not m_bundles or not m_modules:
        raise RuntimeError("Could not locate compressed bundles/modules in v10.1 base HTML")

    bundles_map = json.loads(m_bundles.group(1).strip())
    base_mods_js = gzip.decompress(base64.b64decode(m_modules.group(1).strip())).decode("utf-8")
    print(f"[1/5] Loaded v10.1 base: {len(bundles_map)} bundles, {len(base_mods_js)/1024:.1f} KB JS modules")

    # 2. Extract v10.5 Voice Studio (40 natural 1.0x MP3 clips + JS module)
    bank_raw_bytes, bank_obj, v105_js = extract_v105_voice_studio(v105_html)
    bundles_map["w10_5_naturalVoices40"] = gzip_b64(bank_raw_bytes)
    print(f"[2/5] Extracted v10.5 Voice Studio: {len(bank_obj['clips'])} clips, {len(bank_raw_bytes)/1024:.1f} KB raw JSON")

    # 3. Load v10.3 Ultra Polish module
    w103_js = w103_polish.read_text(encoding="utf-8")
    print(f"[3/5] Loaded v10.3 Ultra-Polish Animations & Game Juice: {len(w103_js)/1024:.1f} KB")

    # 4. Combine & syntax-verify ALL 28 modules + HTML inline scripts
    combined_mods_js = (
        base_mods_js
        + "\n;/* === w10_5_voices: studio_human_voices_v105.module.js === */\n"
        + v105_js
        + "\n;\n"
        + w103_js
        + "\n;\n"
    )

    with tempfile.TemporaryDirectory(prefix="openu_v11_chk_") as td:
        td_path = Path(td)
        node_check_code(v105_js, "v105_voice_studio", td_path)
        node_check_code(w103_js, "w103_ultra_polish", td_path)
        node_check_code(combined_mods_js, "combined_all_28_modules", td_path)

        comp_mods_b64 = gzip_b64(combined_mods_js.encode("utf-8"))
        bundles_json_str = json.dumps(bundles_map, separators=(",", ":"))
        final_html = build_html_document(bundles_json_str, comp_mods_b64)

        # Syntax check every inline <script> in final_html
        inline_scripts = list(re.finditer(r'<script([^>]*)>([\s\S]*?)</script>', final_html))
        checked_inline = 0
        for idx, m in enumerate(inline_scripts):
            attrs = m.group(1) or ""
            body = m.group(2) or ""
            if 'type="application/json"' in attrs or 'type="text/plain"' in attrs:
                continue
            node_check_code(body, f"inline_script_{idx}", td_path)
            checked_inline += 1
        print(f"[4/5] JS syntax verified: 28 combined modules + {checked_inline} inline scripts PASS!")

    # 5. Write outputs into Android assets + standalone HTML + copy 10 Maayan 720p videos
    ASSETS_PUBLIC_DIR.mkdir(parents=True, exist_ok=True)
    ASSETS_VIDEOS_DIR.mkdir(parents=True, exist_ok=True)

    android_index = ASSETS_PUBLIC_DIR / "index.html"
    android_index.write_text(final_html, encoding="utf-8")
    STANDALONE_HTML_OUT.write_text(final_html, encoding="utf-8")

    mp4s = sorted(videos_src_dir.glob("*.mp4"))
    if len(mp4s) != 10:
        raise RuntimeError(f"Expected 10 Maayan 720p MP4 videos, found {len(mp4s)}")
    total_vid_bytes = 0
    for mp4 in mp4s:
        dest = ASSETS_VIDEOS_DIR / mp4.name
        shutil.copy2(mp4, dest)
        total_vid_bytes += dest.stat().st_size

    print(f"[5/5] Written:")
    print(f"  Android asset:   {android_index} ({android_index.stat().st_size / 1048576:.2f} MB)")
    print(f"  Standalone HTML: {STANDALONE_HTML_OUT} ({STANDALONE_HTML_OUT.stat().st_size / 1048576:.2f} MB)")
    print(f"  Kinetic Videos:  {len(mp4s)} MP4s in {ASSETS_VIDEOS_DIR} ({total_vid_bytes / 1048576:.2f} MB)")
    print("=== BUILD v11.0-UNIFIED COMPLETE ===")


if __name__ == "__main__":
    main()
