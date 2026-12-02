# Universal Iron Archive Rule, Full Changelog (v1–v10.5) & File Relocation Map

**Effective Date:** November 30, 2026  
**Scope:** Mandatory across **OpenU Quest (OS 20594\)**, **Project Magen**, and **all Google Drive projects**.

---

## 1\. The Universal Zero-Deletion Iron Archive Rule

> **Mandatory Rule (Zero Exceptions):**  
> Whenever any file is edited, upgraded, or superseded by a newer version — rendering the previous file obsolete:  
> 

> 1. **NEVER leave the obsolete file** in the active production folder (`01-Production-Final-Release`).  
> 2. **NEVER delete or blindly overwrite** the obsolete file.  
> 3. **ALWAYS move the obsolete file immediately** into `02-Archive-Previous-Versions-And-Sources/Archive-vX.Y-YYYY-MM-DD` so every evolutionary stage and audit trail is permanently preserved.  
> 4. **ALWAYS update** `PRODUCTION-MANIFEST.json` in `01` and both Hebrew and English documentation/changelogs in `03` (explaining **What** changed, **How** it was implemented, and **Why**).

### Supporting Governance Rules (Aligned with Project Magen)

1. **Strictly 3 Root Folders Only:** `01-Production-Final-Release`, `02-Archive-Previous-Versions-And-Sources`, `03-Architecture-Docs-QA-And-Examples`. Zero loose root files.  
2. **Zero Clutter in `01`:** Production assets and `PRODUCTION-MANIFEST.json` only — zero READMEs, zero legacy versions, zero test harnesses.  
3. **Atomic Archive-Then-Promote:** Archive outgoing `01` assets into a dated `02/Archive-vX.Y-YYYY-MM-DD` folder first, then promote verified new assets into `01`.  
4. **Anti-Duplication Exist Check:** Always verify Drive before creating any folder or uploading a file.  
5. **Bilingual Documentation Sync:** Maintain parallel Hebrew (`01-Hebrew-Documentation-עברית`) and English (`02-English-Documentation-English`) architecture and release docs in `03`.

---

## 2\. Full Evolution Changelog (v1 to v10.5)

| Stage / Version | Date | Key Engineering & Pedagogical Milestones | Current Location |
| :---- | :---- | :---- | :---- |
| **Stages 1–3** | Nov 14–15, 2026 | 28-platform market research, master blueprint, \$0 DB design, 10 game templates, initial OS 20594 banks | `02-Archive` |
| **Waves 3–6 (v4–v6)** | Nov 16–18, 2026 | 61 subchapters, 61 `#ffffff` simulations, RGBA character cutouts, Duolingo 3D path, first Android prototype | `02-Archive` |
| **Waves 7–8 (v8.2)** | Nov 18–19, 2026 | Bottom-to-top climbing path, 5-character cumulative dialogue feed, 369 poses, 220 backgrounds, 60 videos \+ 10 MP4s | `02-Archive` |
| **Wave 9 (v9.0)** | Nov 19–21, 2026 | 10-agent overhaul: 48 repaired exam MCQs, 5×5 speech bubbles, 91 unit characters, Auto-Ducking voice studio, 304 micro-videos, Settings Hub, 36-exam coach | `02-Archive` |
| **Wave 10 (v10.0)** | Nov 20, 2026 | Lean Vite Lazy Chunks, FSRS-6, 65 Active Discovery prompts, 24 C/POSIX/xv6 Tap-to-Code labs, hardened Supabase, zero local AI weights | `02-Archive` (superseded by v10.1) |
| **v10.1-FINAL** | Nov 23, 2026 | Fixed 91/91 node recursion crash (`isOpeningNode`), full-card click targets, League button wiring, baked 48 MCQ fixes, BiDi & responsive Dock polish | Superseded by v11.0 ➔ `02-Archive/Archive-v10.1-to-v10.5-Superseded-2026-12-02` |
| **v10.2 & v10.3** | Nov 23, 2026 | v10.2/v10.3 Voice Studios, `v10_3_ULTIMATE_Web_Repo`, `w10_3` animation polish & real human voices bank | Polish module unified into v11.0; source files in `02-Archive` |
| **v10.5 KINETIC** | Nov 24, 2026 | 40 Natural Voices (`1.0x`) Studio \+ 10 `Maayan_Kinetic_720p_Animations_v2` MP4s | Unified into v11.0; originals archived in `02-Archive/Archive-v10.1-to-v10.5-Superseded-2026-12-02` |
| **3-Folder Reorg** | Nov 30, 2026 | Eliminated root & folder-10 clutter, established 01/02/03 structure, bilingual deep docs, SVG diagrams & `PRODUCTION-MANIFEST.json` | Completed (0 deletions) |
| **v11.0-UNIFIED Android Studio** | Dec 2, 2026 | Unified v10.1 core + v10.3 polish + v10.5 40 Natural Voices + 10 Maayan 720p MP4s + full Wave 10 UI wiring (Active Discovery 65, Tap-to-Code, Opt-In Oral/AI Coach, FSRS-6 & Ghost Duels Dashboard); fixed 78 raw `<span` topic titles & exact Tanenbaum 10-chapter syllabus; built modern Android Studio project (Gradle 9.1.0, AGP 8.13.0, SDK 36, JBR 25, WebViewAssetLoader HTTPS Range, Native Hebrew TTS, Haptics, EdgeToEdge, Predictive Back); compiled APK (28.08 MB) & verified live on Android 16 Emulator (17/17 QA, 0 errors) | **Active & Canonical in `01-Production-Final-Release`** |

---

## 3\. Complete Before ➔ After Relocation Map (Nov 30, 2026\)

| Original Item | Canonical Destination | Engineering Rationale |
| :---- | :---- | :---- |
| `OpenU_Quest_OS20594_v10_1_FINAL_Offline_App_HTML.zip` | `01-Production-Final-Release` | Latest QA-verified standalone offline app (91/91 nodes, 0 crashes) |
| `OpenU_Quest_OS20594_v10_1_FINAL_Android_Studio_Project.zip` | `01-Production-Final-Release` | Latest Android Studio project matching v10.1-FINAL |
| `OpenU_Quest_OS20594_v10_3_ULTIMATE_Web_Repo.zip` | `01-Production-Final-Release` | Newest Vite dev repo (flagged in deliberation vs. v10.1 Web Repo) |
| `w10_3_ultra_polish_animations_and_games.module.js` & `w10_3_real_human_voices_bank.json` | `01-Production-Final-Release` | Latest standalone animation polish & voice bank modules |
| `OpenU_Quest_v10_5_Natural_1x_Voice_Studio.html` | `01-Production-Final-Release` | Latest 1.0x natural voice studio (supersedes v10.2 & v10.3 previews) |
| `Maayan_Kinetic_720p_Animations_v2_Ch01_to_Ch10` | `01-Production-Final-Release` | Latest 10 kinetic 720p MP4 chapter animations (supersedes v1 folder) |
| Legacy folders `Stage 1–3`, `04`–`09` | `02-Archive-Previous-Versions-And-Sources` | Full historical preservation of all early stages, waves, and paused v11 hub |
| Superseded `v10.0`, `v10.1 Web Repo`, `v10.2/v10.3 previews`, `Maayan v1`, QA script | `02-Archive/.../Archive-v10.0-to-v10.3-Superseded-Files-2026-11-30` | Replaced by newer builds/assets; preserved with zero deletions |
| Loose root `cinema_videos_*`, `explainer_videos_*` & duplicate v1–v10 doc | `02-Archive/.../Archive-Loose-Root-Media-And-Duplicates-2026-11-30` | Cleared root clutter without deleting any file |
| Existing Hebrew docs \+ 4 new Hebrew docs & SVG diagrams | `03-Architecture-Docs-QA-And-Examples/01-Hebrew-Documentation-עברית` | Complete Hebrew documentation hub |
| 4 new English docs & SVG diagrams | `03-Architecture-Docs-QA-And-Examples/02-English-Documentation-English` | Complete English documentation hub |
| 15 historical `00_OpenU_Quest_Wave*` specs/prompts \+ QA JSON reports | `03-Architecture-Docs-QA-And-Examples/03-Historical-Specs-QA-And-Wave-Prompts` | Centralized historical specs & automated QA reports |

