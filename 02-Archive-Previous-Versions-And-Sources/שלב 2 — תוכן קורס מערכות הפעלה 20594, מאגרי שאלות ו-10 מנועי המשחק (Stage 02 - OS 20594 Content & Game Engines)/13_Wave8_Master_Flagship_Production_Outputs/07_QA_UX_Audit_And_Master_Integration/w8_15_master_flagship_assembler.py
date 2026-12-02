#!/usr/bin/env python3
"""
w8_15_master_flagship_assembler.py
==================================
Agent 15 (Wave 8) — Final Flagship App Assembler & Android Studio Packager.

Unifies ALL 14 Wave 8 Agents into:
  1. OpenU_Quest_v8_Flagship_Master_App.html  (100% offline, 0 eval, 0 external CDNs,
     11 inline Wave 8 JS modules + 9 Gzip+Base64 JSON data bundles decoded natively via
     DecompressionStream('gzip') -> JSON.parse)
  2. OpenU_Quest_v8_Android_Studio_Project.zip (updated Android Studio WebView project
     with OpenU Quest v8 Flagship App in android/app/src/main/assets/public/index.html)
  3. WAVE8_FINAL_RELEASE_VERIFICATION_REPORT.json
"""

import base64
import gzip
import json
import os
import shutil
import subprocess
import sys
import zipfile
from datetime import datetime, timezone
from pathlib import Path

BASE = Path("/working_dir/c_b46dd3d14fde02ae")
DOWNLOADS = BASE / "downloads"
OUT_AGENT15 = BASE / "wave8_build" / "agent15"
CANVAS_OUT = BASE / "artifacts" / "file_generation" / "ttl=63d" / "output"

JS_MODULES = [
    ("agent_03", DOWNLOADS / "w8_03_character_director_engine.module.js"),
    ("agent_04", DOWNLOADS / "w8_04_dynamic_world_backdrop_engine.module.js"),
    ("agent_05", DOWNLOADS / "w8_05_animated_video_clips_engine.module.js"),
    ("agent_06", DOWNLOADS / "w8_06_61_nextgen_interactive_sims.module.js"),
    ("agent_09", DOWNLOADS / "w8_09_pedagogy_fsrs_and_questions_engine.module.js"),
    ("agent_10", DOWNLOADS / "w8_10_flagship_games_ch01_to_ch05.module.js"),
    ("agent_11", DOWNLOADS / "w8_11_flagship_games_ch06_to_ch10.module.js"),
    ("agent_12", BASE / "wave8_build" / "agent12" / "w8_12_adaptive_audio_music_and_5voices.module.js"),
    ("agent_13", BASE / "wave8_build" / "agent13" / "w8_13_databases_local_and_competitive_sync.module.js"),
    ("agent_02", DOWNLOADS / "w8_02_cumulative_dialogue_feed_player.module.js"),
    ("agent_01", DOWNLOADS / "w8_01_core_shell_map_and_transitions.module.js"),
]

JSON_BUNDLES = {
    "castAtlas": DOWNLOADS / "w8_03_nanobanana_cast_150_poses_atlas.bundle.json",
    "bgAtlas": DOWNLOADS / "w8_04_nanobanana_100_cs_backgrounds_atlas.bundle.json",
    "clipsLib": DOWNLOADS / "w8_05_40_animated_clips_library.bundle.json",
    "simGuides": DOWNLOADS / "w8_06_sims_maayan_guides.bundle.json",
    "dialoguesCh1to5": DOWNLOADS / "w8_07_dialogues_ch01_to_ch05.bundle.json",
    "dialoguesCh6to10": DOWNLOADS / "w8_08_dialogues_ch06_to_ch10.bundle.json",
    "questions36": DOWNLOADS / "w8_09_master_questions_and_36_exams.bundle.json",
    "audioPresets": BASE / "wave8_build" / "agent12" / "w8_12_audio_presets_and_sfx.bundle.json",
    "dbSpec": BASE / "wave8_build" / "agent13" / "w8_13_db_schema_and_leaderboard_spec.json",
}


def safe_inline_script(js_text: str) -> str:
    return js_text.replace("</script>", "<\\/script>").replace("</SCRIPT>", "<\\/SCRIPT>")


def gzip_b64_file(path: Path) -> str:
    raw = path.read_bytes()
    gz = gzip.compress(raw, compresslevel=9)
    return base64.b64encode(gz).decode("ascii")


def build_flagship_html() -> Path:
    OUT_AGENT15.mkdir(parents=True, exist_ok=True)
    CANVAS_OUT.mkdir(parents=True, exist_ok=True)

    compressed_bundles = {}
    bundle_stats = {}
    for key, p in JSON_BUNDLES.items():
        if not p.exists():
            raise FileNotFoundError(f"Missing Wave 8 bundle: {p}")
        b64 = gzip_b64_file(p)
        compressed_bundles[key] = b64
        bundle_stats[key] = {"file": p.name, "rawBytes": p.stat().st_size, "gzB64Bytes": len(b64)}

    inline_scripts = []
    module_stats = []
    for aid, p in JS_MODULES:
        if not p.exists():
            raise FileNotFoundError(f"Missing Wave 8 module: {p}")
        code = p.read_text(encoding="utf-8")
        inline_scripts.append(f'<script data-wave8-agent="{aid}" data-file="{p.name}">\n{safe_inline_script(code)}\n</script>')
        module_stats.append({"agent": aid, "file": p.name, "bytes": p.stat().st_size})

    bundles_json_str = json.dumps(compressed_bundles, separators=(",", ":"))

    html = f"""<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>OpenU Quest v8 — קורס 20594 מערכות הפעלה</title>
  <style>
    :root {{
      --w8-bg: #f1f5f9;
      --w8-surface: #ffffff;
      --w8-ink: #0f172a;
      --w8-muted: #475569;
      --w8-accent: #2563eb;
      --w8-emerald: #10b981;
      --w8-border: #e2e8f0;
    }}
    * {{ box-sizing: border-box; }}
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
    /* Enforced pure white surface for simulations & video canvases even in night mode */
    .w8-sim-surface, .w8-video-surface, canvas.sim-canvas, svg.sim-svg {{
      background-color: #ffffff !important;
      color: #0f172a !important;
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
      background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 55%, #0284c7 100%);
      color: #ffffff;
      padding: 24px;
      text-align: center;
      transition: opacity 0.35s ease;
    }}
    #w8-boot-splash.hidden {{
      opacity: 0;
      pointer-events: none;
    }}
    .w8-boot-bar {{
      width: min(320px, 85vw);
      height: 10px;
      background: rgba(255,255,255,0.2);
      border-radius: 999px;
      overflow: hidden;
    }}
    .w8-boot-fill {{
      height: 100%;
      width: 15%;
      background: linear-gradient(90deg, #34d399, #38bdf8);
      border-radius: 999px;
      transition: width 0.25s ease;
    }}
    #w8-map-root {{
      width: 100%;
      min-height: 100vh;
      position: relative;
      z-index: 1;
    }}
    #w8-quick-dock {{
      position: fixed;
      bottom: 14px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 900;
      display: flex;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 999px;
      background: rgba(15, 23, 42, 0.92);
      backdrop-filter: blur(10px);
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.28);
      max-width: calc(100vw - 20px);
      overflow-x: auto;
    }}
    .w8-dock-btn {{
      border: none;
      border-radius: 999px;
      padding: 8px 14px;
      font-size: 13px;
      font-weight: 700;
      color: #ffffff;
      background: rgba(255,255,255,0.14);
      cursor: pointer;
      white-space: nowrap;
      transition: transform 0.12s, background 0.15s;
    }}
    .w8-dock-btn:active {{ transform: scale(0.95); }}
    .w8-dock-btn.primary {{ background: #2563eb; }}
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
    #w8-stage-overlay.open {{
      display: flex;
    }}
    .w8-stage-topbar {{
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 12px 16px;
      background: #ffffff;
      border-bottom: 2px solid #e2e8f0;
      flex-shrink: 0;
    }}
    .w8-stage-title {{
      font-size: 16px;
      font-weight: 800;
      color: #0f172a;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }}
    .w8-stage-back {{
      border: none;
      border-radius: 12px;
      padding: 8px 14px;
      background: #0f172a;
      color: #ffffff;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      flex-shrink: 0;
    }}
    #w8-stage-body {{
      flex: 1;
      overflow-y: auto;
      padding: 14px 12px 90px;
      -webkit-overflow-scrolling: touch;
    }}
  </style>
</head>
<body>
  <div id="w8-boot-splash" aria-live="polite">
    <div style="font-size:44px;">🚀</div>
    <h1 style="margin:0;font-size:24px;font-weight:900;">OpenU Quest — מערכות הפעלה 20594</h1>
    <div id="w8-boot-status" style="font-size:14px;opacity:0.9;">טוען מנוע לימוד, דמויות, סימולציות ומשחקים...</div>
    <div class="w8-boot-bar"><div id="w8-boot-fill" class="w8-boot-fill"></div></div>
  </div>

  <main id="w8-map-root"></main>

  <nav id="w8-quick-dock" aria-label="ניווט מהיר">
    <button type="button" class="w8-dock-btn primary" data-dock="continue">▶ המשך בלמידה</button>
    <button type="button" class="w8-dock-btn" data-dock="league">🏆 ליגה והתקדמות</button>
    <button type="button" class="w8-dock-btn" data-dock="videos">🎬 סרטוני מעיין</button>
    <button type="button" class="w8-dock-btn" data-dock="exams">📝 בחינות</button>
    <button type="button" class="w8-dock-btn" data-dock="audio">🔊 שמע</button>
  </nav>

  <section id="w8-stage-overlay" role="dialog" aria-modal="true" aria-label="מסך למידה">
    <header class="w8-stage-topbar">
      <button type="button" id="w8-stage-close" class="w8-stage-back">← חזרה למפה</button>
      <div id="w8-stage-title" class="w8-stage-title">OpenU Quest</div>
      <div id="w8-stage-xp" style="font-weight:800;font-size:13px;color:#1d4ed8;">⚡ 0 XP</div>
    </header>
    <div id="w8-stage-body"></div>
  </section>

  <!-- Canonical Wave 8 EventBus -->
  <script>
  (function () {{
    'use strict';
    window.OpenU = window.OpenU || {{}};
    window.OpenU.Wave8 = window.OpenU.Wave8 || {{}};
    if (!window.OpenU.EventBus) {{
      var listeners = Object.create(null);
      window.OpenU.EventBus = {{
        on: function (evt, fn) {{
          if (!listeners[evt]) listeners[evt] = [];
          listeners[evt].push(fn);
          return function () {{
            listeners[evt] = (listeners[evt] || []).filter(function (f) {{ return f !== fn; }});
          }};
        }},
        off: function (evt, fn) {{
          if (!listeners[evt]) return;
          listeners[evt] = listeners[evt].filter(function (f) {{ return f !== fn; }});
        }},
        emit: function (evt, payload) {{
          var list = (listeners[evt] || []).slice();
          for (var i = 0; i < list.length; i++) {{
            try {{ list[i](payload); }} catch (_e) {{}}
          }}
        }}
      }};
    }}
  }})();
  </script>

  <!-- Embedded Compressed Wave 8 Data Bundles (Gzip + Base64, decoded via DecompressionStream -> JSON.parse) -->
  <script id="w8-compressed-bundles" type="application/json">{bundles_json_str}</script>

  <!-- All 11 Wave 8 Engine Modules (Agents 01-13) -->
  {"".join(inline_scripts)}

  <!-- Agent 15 Unified Master Flagship Orchestrator -->
  <script>
  (function () {{
    'use strict';
    var W8 = window.OpenU.Wave8;
    var Bus = window.OpenU.EventBus;

    var splash = document.getElementById('w8-boot-splash');
    var bootStatus = document.getElementById('w8-boot-status');
    var bootFill = document.getElementById('w8-boot-fill');
    var mapRoot = document.getElementById('w8-map-root');
    var overlay = document.getElementById('w8-stage-overlay');
    var stageTitle = document.getElementById('w8-stage-title');
    var stageBody = document.getElementById('w8-stage-body');
    var stageXp = document.getElementById('w8-stage-xp');
    var closeBtn = document.getElementById('w8-stage-close');

    var activeCleanup = null;
    var subchaptersIndex = Object.create(null);
    var decodedBundles = Object.create(null);

    function setBootProgress(pct, msg) {{
      if (bootFill) bootFill.style.width = pct + '%';
      if (bootStatus && msg) bootStatus.textContent = msg;
    }}

    function b64ToBytes(b64) {{
      var bin = atob(b64);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return bytes;
    }}

    async function gunzipJson(b64) {{
      var bytes = b64ToBytes(b64);
      if (typeof DecompressionStream === 'function') {{
        var ds = new DecompressionStream('gzip');
        var stream = new Blob([bytes]).stream().pipeThrough(ds);
        var text = await new Response(stream).text();
        return JSON.parse(text);
      }}
      throw new Error('DecompressionStream unavailable');
    }}

    function indexDialogues(bundle) {{
      if (!bundle) return;
      var subs = bundle.subchapters || (Array.isArray(bundle) ? bundle : []);
      if (Array.isArray(subs)) {{
        subs.forEach(function (s) {{
          if (s && s.subchapterId) subchaptersIndex[String(s.subchapterId)] = s;
        }});
      }} else if (subs && typeof subs === 'object') {{
        Object.keys(subs).forEach(function (k) {{
          subchaptersIndex[String(k)] = subs[k];
        }});
      }}
    }}

    function refreshXpBadge() {{
      if (!stageXp || !W8.Databases) return;
      var st = W8.Databases.getState();
      stageXp.textContent = '⚡ ' + (st.economy.xp || 0) + ' XP';
    }}

    function closeStage() {{
      if (typeof activeCleanup === 'function') {{
        try {{ activeCleanup(); }} catch (_e) {{}}
        activeCleanup = null;
      }}
      stageBody.innerHTML = '';
      overlay.classList.remove('open');
      if (W8.AudioVoiceAndMusic) W8.AudioVoiceAndMusic.crossfadeTo('map_ambient', 0.5);
    }}

    function openStage(title, mountFn, cleanupFn) {{
      closeStage();
      stageTitle.textContent = title || 'OpenU Quest';
      refreshXpBadge();
      overlay.classList.add('open');
      activeCleanup = cleanupFn || null;
      try {{
        mountFn(stageBody);
      }} catch (err) {{
        stageBody.innerHTML = '<div style="padding:24px;text-align:center;"><h3>טעינת המסך</h3><p>ניתן לחזור למפה ולבחור שלב אחר.</p></div>';
      }}
    }}

    function openNode(nodeId) {{
      var id = String(nodeId || '1.1').trim();
      var gameMatch = id.match(/^(\\d+)\\.F$/i) || id.match(/^G(\\d+)$/i);
      if (gameMatch) {{
        var chNum = parseInt(gameMatch[1], 10);
        var gid = 'G' + String(chNum).padStart(2, '0');
        var engine = chNum <= 5 ? W8.FlagshipGamesCh1to5 : W8.FlagshipGamesCh6to10;
        if (W8.AudioVoiceAndMusic) W8.AudioVoiceAndMusic.crossfadeTo('games_arcade', 0.5);
        openStage('משחק סיום פרק ' + chNum, function (el) {{
          if (engine && typeof engine.mount === 'function') {{
            engine.mount(el, {{ gameId: gid, chapterNumber: chNum }});
          }}
        }}, function () {{
          if (engine && typeof engine.cleanup === 'function') engine.cleanup();
        }});
        return;
      }}

      var sub = subchaptersIndex[id] || subchaptersIndex['1.1'];
      if (W8.AudioVoiceAndMusic) W8.AudioVoiceAndMusic.crossfadeTo('dialogue_lofi', 0.5);
      openStage((sub && sub.title) ? sub.title : ('תת-פרק ' + id), function (el) {{
        if (W8.DialogueFeedPlayer && typeof W8.DialogueFeedPlayer.mount === 'function') {{
          W8.DialogueFeedPlayer.mount(el, {{
            subchapter: sub,
            subchapterId: id,
            onComplete: function () {{
              if (W8.Databases) W8.Databases.recordTopicCompleted(id, 'sub_' + id, '20594');
              refreshXpBadge();
            }}
          }});
        }}
      }}, function () {{
        if (W8.DialogueFeedPlayer && typeof W8.DialogueFeedPlayer.cleanup === 'function') W8.DialogueFeedPlayer.cleanup();
      }});
    }}

    function openVideosTheater() {{
      var clips = (decodedBundles.clipsLib && decodedBundles.clipsLib.clips) || [];
      if (W8.AudioVoiceAndMusic) W8.AudioVoiceAndMusic.crossfadeTo('maayan_playful', 0.5);
      openStage('אולפן הסרטונים של מעיין (' + clips.length + ')', function (el) {{
        var playerHost = document.createElement('div');
        playerHost.style.marginBottom = '16px';
        var list = document.createElement('div');
        list.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;';
        el.appendChild(playerHost);
        el.appendChild(list);

        function playClip(cid) {{
          playerHost.innerHTML = '';
          if (W8.AnimatedVideoClipsStudio && typeof W8.AnimatedVideoClipsStudio.mount === 'function') {{
            W8.AnimatedVideoClipsStudio.mount(playerHost, {{ clipId: cid, autoplay: true }});
          }}
        }}

        clips.forEach(function (c, idx) {{
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.style.cssText = 'text-align:right;padding:12px;border-radius:14px;border:2px solid #e2e8f0;background:#ffffff;color:#0f172a;font-weight:700;font-size:13px;cursor:pointer;';
          btn.textContent = (idx + 1) + '. ' + (c.titleHe || c.title || c.id);
          btn.addEventListener('click', function () {{ playClip(c.id || c.clipId); }});
          list.appendChild(btn);
        }});
        if (clips.length) playClip(clips[0].id || clips[0].clipId);
      }}, function () {{
        if (W8.AnimatedVideoClipsStudio && typeof W8.AnimatedVideoClipsStudio.cleanup === 'function') W8.AnimatedVideoClipsStudio.cleanup();
      }});
    }}

    function openExamsArena() {{
      if (W8.AudioVoiceAndMusic) W8.AudioVoiceAndMusic.crossfadeTo('questions_focus', 0.5);
      openStage('זירת השאלות ו-36 מועדי הבחינות', function (el) {{
        if (W8.PedagogyAndQuestions && typeof W8.PedagogyAndQuestions.mount === 'function') {{
          W8.PedagogyAndQuestions.mount(el, {{ mode: 'practice', subchapterId: '1.1', courseId: '20594' }});
        }}
      }}, function () {{
        if (W8.PedagogyAndQuestions && typeof W8.PedagogyAndQuestions.cleanup === 'function') W8.PedagogyAndQuestions.cleanup();
      }});
    }}

    function openLeagueModal() {{
      openStage('ליגה שבועית והתקדמות אישית', function (el) {{
        if (W8.Databases && typeof W8.Databases.mount === 'function') {{
          W8.Databases.mount(el, {{}});
        }}
      }});
    }}

    function openAudioModal() {{
      openStage('מיקסר שמע וקולות הדמויות', function (el) {{
        if (W8.AudioVoiceAndMusic && typeof W8.AudioVoiceAndMusic.mount === 'function') {{
          W8.AudioVoiceAndMusic.mount(el, {{}});
        }}
      }});
    }}

    async function bootstrap() {{
      try {{
        setBootProgress(22, 'פורס מאגרי דמויות, רקעים ודיאלוגים...');
        var rawMap = JSON.parse(document.getElementById('w8-compressed-bundles').textContent || '{{}}');
        var keys = Object.keys(rawMap);
        for (var i = 0; i < keys.length; i++) {{
          var k = keys[i];
          decodedBundles[k] = await gunzipJson(rawMap[k]);
          setBootProgress(25 + Math.round(((i + 1) / keys.length) * 55), 'נטען מאגר ' + (i + 1) + ' מתוך ' + keys.length + '...');
        }}

        window.__W8_03_ATLAS__ = decodedBundles.castAtlas;
        W8.MasterQuestionsBundle = decodedBundles.questions36;
        indexDialogues(decodedBundles.dialoguesCh1to5);
        indexDialogues(decodedBundles.dialoguesCh6to10);

        setBootProgress(86, 'מאתחל את כל 15 מנועי גל 8...');
        if (W8.Databases) W8.Databases.init({{ eventBus: Bus }});
        if (W8.AudioVoiceAndMusic) W8.AudioVoiceAndMusic.init({{ eventBus: Bus }});
        if (W8.NanoBananaCastStudio) await W8.NanoBananaCastStudio.init({{ atlas: decodedBundles.castAtlas }});
        if (W8.DynamicWorldBackdrop) W8.DynamicWorldBackdrop.init({{ atlas: decodedBundles.bgAtlas }});
        if (W8.AnimatedVideoClipsStudio) W8.AnimatedVideoClipsStudio.init({{ clipsLibrary: decodedBundles.clipsLib }});
        if (W8.InteractiveSimsMaster) W8.InteractiveSimsMaster.init({{ maayanGuides: decodedBundles.simGuides }});
        if (W8.PedagogyAndQuestions) W8.PedagogyAndQuestions.init({{ bundle: decodedBundles.questions36, eventBus: Bus }});
        if (W8.FlagshipGamesCh1to5) W8.FlagshipGamesCh1to5.init({{ eventBus: Bus }});
        if (W8.FlagshipGamesCh6to10) W8.FlagshipGamesCh6to10.init({{ eventBus: Bus }});
        if (W8.DialogueFeedPlayer) W8.DialogueFeedPlayer.init({{ eventBus: Bus }});

        var st = W8.Databases ? W8.Databases.getState() : null;
        var startNode = (st && st.progress.courses['20594'] && st.progress.courses['20594'].currentSubchapter) || '1.1';

        if (W8.CoreShellAndMap) {{
          W8.CoreShellAndMap.init({{
            courseId: '20594',
            activeNodeId: startNode,
            stats: st ? {{ xp: st.economy.xp, streak: st.economy.streak, league: st.economy.leagueId }} : {{}}
          }});
          W8.CoreShellAndMap.mount(mapRoot, {{}});
        }}

        Bus.on('node:open', function (payload) {{
          var nid = (payload && (payload.nodeId || payload.subchapterId || payload.id)) || (typeof payload === 'string' ? payload : '1.1');
          openNode(nid);
        }});
        Bus.on('xp:gained', refreshXpBadge);

        closeBtn.addEventListener('click', closeStage);
        document.getElementById('w8-quick-dock').addEventListener('click', function (e) {{
          var btn = e.target && e.target.closest ? e.target.closest('button[data-dock]') : null;
          if (!btn) return;
          var act = btn.getAttribute('data-dock');
          if (act === 'continue') openNode(startNode);
          else if (act === 'league') openLeagueModal();
          else if (act === 'videos') openVideosTheater();
          else if (act === 'exams') openExamsArena();
          else if (act === 'audio') openAudioModal();
        }});

        W8.MasterFlagshipAssembler = {{
          version: '8.0.0',
          agentId: 'agent_15',
          subchaptersLoaded: Object.keys(subchaptersIndex).length,
          openNode: openNode,
          closeStage: closeStage,
          openLeagueModal: openLeagueModal,
          openVideosTheater: openVideosTheater,
          openExamsArena: openExamsArena,
          openAudioModal: openAudioModal
        }};

        setBootProgress(100, 'מוכן!');
        setTimeout(function () {{ splash.classList.add('hidden'); }}, 220);
      }} catch (err) {{
        setBootProgress(100, 'שגיאת טעינה: ' + (err && err.message ? err.message : String(err)));
      }}
    }}

    if (document.readyState === 'loading') {{
      document.addEventListener('DOMContentLoaded', bootstrap);
    }} else {{
      bootstrap();
    }}
  }})();
  </script>
</body>
</html>
"""

    out_html = OUT_AGENT15 / "OpenU_Quest_v8_Flagship_Master_App.html"
    out_html.write_text(html, encoding="utf-8")
    shutil.copy2(out_html, CANVAS_OUT / "OpenU_Quest_v8_Flagship_Master_App.html")
    return out_html, module_stats, bundle_stats


def build_android_zip(flagship_html: Path) -> Path:
    src_zip = DOWNLOADS / "v6_android_studio_project.zip"
    out_zip = OUT_AGENT15 / "OpenU_Quest_v8_Android_Studio_Project.zip"
    html_bytes = flagship_html.read_bytes()

    with zipfile.ZipFile(src_zip, "r") as zin, zipfile.ZipFile(out_zip, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as zout:
        for info in zin.infolist():
            new_name = info.filename.replace("OpenU_Quest_v6_Android_Studio_Project", "OpenU_Quest_v8_Android_Studio_Project")
            if new_name.endswith("assets/public/index.html"):
                zout.writestr(new_name, html_bytes)
            elif new_name.endswith("android/app/build.gradle"):
                txt = zin.read(info.filename).decode("utf-8", errors="replace")
                txt = txt.replace('versionName "6.0.0"', 'versionName "8.0.0"').replace("versionCode 6", "versionCode 8")
                zout.writestr(new_name, txt.encode("utf-8"))
            else:
                zout.writestr(new_name, zin.read(info.filename))
    return out_zip


def main():
    out_html, mod_stats, bnd_stats = build_flagship_html()
    out_zip = build_android_zip(out_html)

    # Run Agent 14's auditor on the final assembled Flagship HTML!
    sys.path.insert(0, str(BASE / "wave8_build" / "agent14"))
    import w8_14_master_qa_ui_ux_auditor as auditor

    search_dirs = [DOWNLOADS, BASE / "wave8_build" / "agent12", BASE / "wave8_build" / "agent13"]
    qa_rep = auditor.run_audit(
        search_dirs,
        extra_html_paths=[out_html],
        out_json=OUT_AGENT15 / "w8_15_post_assembly_qa.json",
    )

    final_report = {
        "schemaVersion": "8.0.0",
        "agentId": "agent_15",
        "namespace": "window.OpenU.Wave8.MasterFlagshipAssembler",
        "releasedAt": datetime.now(timezone.utc).isoformat(),
        "deliverables": {
            "flagshipHtml": {
                "filename": out_html.name,
                "sizeBytes": out_html.stat().st_size,
                "sizeMB": round(out_html.stat().st_size / (1024 * 1024), 2),
            },
            "androidStudioZip": {
                "filename": out_zip.name,
                "sizeBytes": out_zip.stat().st_size,
                "sizeMB": round(out_zip.stat().st_size / (1024 * 1024), 2),
            },
        },
        "integratedModulesCount": len(mod_stats),
        "integratedBundlesCount": len(bnd_stats),
        "modules": mod_stats,
        "bundles": bnd_stats,
        "postAssemblyQa": {
            "overallScore": qa_rep["overallScore"],
            "totalChecksExecuted": qa_rep["totalChecksExecuted"],
            "totalPassed": qa_rep["totalPassed"],
            "totalWarnings": qa_rep["totalWarnings"],
            "totalFailures": qa_rep["totalFailures"],
            "chromiumAudit": qa_rep.get("chromiumAudit", {}),
        },
    }

    rep_path = OUT_AGENT15 / "WAVE8_FINAL_RELEASE_VERIFICATION_REPORT.json"
    rep_path.write_text(json.dumps(final_report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps({
        "flagshipHtmlMB": final_report["deliverables"]["flagshipHtml"]["sizeMB"],
        "androidZipMB": final_report["deliverables"]["androidStudioZip"]["sizeMB"],
        "qaScore": qa_rep["overallScore"],
        "passed": qa_rep["totalPassed"],
        "totalChecks": qa_rep["totalChecksExecuted"],
        "failures": qa_rep["totalFailures"],
        "chromiumAvailable": qa_rep.get("chromiumAudit", {}).get("available", False),
    }, ensure_ascii=False))


if __name__ == "__main__":
    main()
