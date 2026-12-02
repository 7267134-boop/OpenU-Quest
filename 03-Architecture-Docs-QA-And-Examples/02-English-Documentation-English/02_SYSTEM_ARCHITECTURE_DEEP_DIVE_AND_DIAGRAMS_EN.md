# OpenU Quest (OS 20594\) — Deep System Architecture & Diagrams

**Documented Versions:** v10.1-FINAL / v10.3-ULTIMATE / v10.5-KINETIC  
**Last Updated:** November 30, 2026

---

## 1\. High-Level 6-Layer System Architecture

```
flowchart TB
    subgraph L1["Layer 1: Mobile-First RTL UI & 3D Winding Path"]
        PATH["91-Node 3D Climbing Path (1.1 ➔ 10.F)<br/>100% Free Jump + Chapter Elevator"]
        DOCK["Responsive Quick Dock<br/>Continue | Code Labs | Coach | Exams | Videos | Audio | Settings | League"]
        SETTINGS["Settings Hub (5 Categories + 4 Smart Presets)"]
    end

    subgraph L2["Layer 2: Live Characters, Speech & Media Engine"]
        FEED["Cumulative Vertical Dialogue Feed<br/>Avital ➔ Yair ➔ Maayan ➔ Dino ➔ Prof. Yossi"]
        CAST["369 RGBA Poses + 25 Speech Bubbles + 91 Unit Action Characters"]
        AUDIO["Web Audio Bus + v10.5 Voice Studio (40 Natural 1.0x Voices)<br/>EQ + Compressor + 20% Auto-Ducking + 203-Term OS Pronunciation Dict"]
        VIDEO["304 Micro-Videos (Reels Theater) + 10 Maayan Kinetic 720p MP4s (v2)"]
    end

    subgraph L3["Layer 3: Interactive Simulations & Code Labs"]
        SIMS["61 Interactive Pure-White (#ffffff) Simulations"]
        GAMES["10 60FPS Canvas Game Engines + v10.3 Ultra-Polish Module"]
        CODELABS["24 Tap-to-Code Labs (C / POSIX / xv6)"]
    end

    subgraph L4["Layer 4: Pedagogy & Verified Exam Bank"]
        FSRS["FSRS-6 Spaced Repetition + 14-Day Sprint + 10-Chapter Heatmap"]
        DISC["65 Active Discovery Micro-Questions"]
        EXAMS["Canonical QuestionV10 Schema: 258 Verified MCQs + 36 Past Exams"]
    end

    subgraph L5["Layer 5: Offline Data & Lazy Chunk Pipeline"]
        CHUNKS["Vite Lazy Chunks (Max 2.90MB/file)<br/>chapters/ | cast/ | backgrounds/ | videos/ | exams/ | wave10/"]
        SW["Service Worker + IndexedDB Storage Quota Manager"]
    end

    subgraph L6["Layer 6: Optional Zero-Cost Cloud & Native Distribution"]
        SUPA["Hardened Supabase SQL (RLS, Idempotency, XP Clamp, Ghost Duels)"]
        CF["Cloudflare Pages + Worker AI Proxy (Dec 2026 Compliant)"]
        ANDROID["Capacitor / Android Studio (APK / AAB)"]
    end

    L1 --> L2
    L2 --> L3
    L2 --> L4
    L3 --> L5
    L4 --> L5
    L5 --> L6
```

---

## 2\. Subchapter Learning & Character Handoff Flow

```
[91-Node 3D Path] ──► Tap Any Node (e.g., 1.1 or 4.2, 100% Free Jump)
        │
        ▼
1. Avital (Intuitive Opening)
   • Eye-level Hebrew explanation, streaming text, strict BiDi isolation
   • Natural 1.0x voice narration with automatic 20% background music ducking
        │
        ▼
2. Yair (Engineering Depth & Exam Traps)
   • Appends below Avital in the same cumulative vertical dialogue feed
   • Highlights C/POSIX/xv6 nuances and recurring traps from 36 OpenU exams
        │
        ▼
3. Maayan (Visual & Interactive Lab)
   • Launches pure-white (#ffffff) interactive OS simulation
   • Offers calibrated micro-video (304 total) or 720p Kinetic v2 chapter video
        │
        ▼
4. Assessment Loop: Dino (Warm-Up) ──► Prof. Yossi (Deep Exam MCQs) ──► FSRS-6
   • Active Discovery (65) + Canonical QuestionV10 (258) + Tap-to-Code (24)
   • Updates 10-chapter mastery heatmap and optional Ghost Duel leaderboard
```

---

## 3\. Codebase & Module Architecture (84-File Vite Production Repo)

### Core Runtime (`src/`)

- `src/app_shell.js` & `src/styles/app_shell.css`: Main UI shell, 91-node 3D winding path, responsive Quick Dock, and `file://` CORS guard.  
- `src/core/event_bus.js`: Internal pub/sub bus (`node:open`, `settings:changed`, `mcq:validated`) protected by `isOpeningNode` re-entrancy guard (resolving the v10.0 stack overflow bug).  
- `src/core/fsrs6.engine.js`: Unified FSRS-6 spaced repetition scheduler and `getMasteryMap()` exporter.  
- `src/core/lazy_chunk_loader.js` & `src/core/storage_quota_manager.js`: On-demand per-chapter chunk fetching and browser storage quota management.  
- `src/core/db_and_league_sync_v10.js`: Hardened Supabase sync, idempotent event logging, XP clamping, and Ghost Duels.

### Wave 10 & v10.3 Feature Modules

- `src/wave10/w10_03_opus_audio_player_v10.module.js`: 16kbps Opus playback with Web Audio fallback and 4-channel mixer.  
- `src/wave10/w10_04_active_discovery_widget.module.js`: 65 Active Discovery prompts.  
- `src/wave10/w10_05_tap_to_code_posix_xv6.module.js`: 24 interactive Tap-to-Code challenges covering `fork`, `exec`, `pipe`, semaphores, mutexes, and xv6 internals.  
- `src/wave10/w10_08_optin_cloud_ai_client.module.js`: Strictly opt-in Cloud AI client (zero forced local weights, zero `gemini-2.5-*` references).  
- `w10_3_ultra_polish_animations_and_games.module.js`: 60FPS animation and 10-game polish upgrade.

### Lazy Content Chunks (`public/chunks/`)

- `chapters/ch01.json`–`ch10.json`: Complete 10-chapter OS 20594 curriculum (61 subchapters).  
- `cast/core_cast_hd.json` \+ `cast_ch01..10.json`: 369 RGBA character poses.  
- `backgrounds/bg_shared.json` \+ `bg_ch01..10.json`: 220 Parallax world backgrounds.  
- `videos/videos_ch01..10.json`: 304 calibrated micro-videos.  
- `exams/` \+ `questions/questions_v10_canonical.json`: 36 past exam papers and 258 verified MCQs (0 leaked spoilers, 0 placeholders).  
- `wave10/`: `active_discovery_65.json`, `audio_catalog_v10.json`, `coding_challenges_24.json`.

### Infrastructure, CI/CD & Automated QA

- `supabase/supabase_v10_hardened_schema.sql`: Hardened Postgres schema with RLS.  
- `workers/cloudflare_worker_ai_proxy.js` & `wrangler.toml`: Serverless AI proxy.  
- `.github/workflows/`: Automated Cloudflare Pages \+ Play Store release & Supabase keep-alive cron.  
- `tests/w10_02_playwright_e2e_gate.spec.js` & `tests/run_openu_quest_full_qa_suite.mjs`: Automated E2E verification across 4 mobile/tablet viewports (`360x800`, `390x844`, `412x915`, `768x1024`, 0px horizontal overflow, 0 severe errors).