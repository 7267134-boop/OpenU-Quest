# OpenU Quest — Master Overview, 3-Folder Governance Map & Run Guide (Operating Systems 20594\)

**Reorganization & Verification Date:** December 2, 2026 (**v11.0-UNIFIED Android Studio Release**)  
**Google Drive Root Folder:** `OpenU Quest - ארכיטקטורת אפליקציית לימוד ומשחקים (אוניברסיטה פתוחה)` (`19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0`)  
**GitHub Repository:** `https://github.com/7267134-boop/OpenU-Quest`  
**Governance Model:** Strict 3-Folder Separation (modeled after **Project Magen** — `1ukFHwpE_30ffW4qGW7fFeHuxhzAy0LQ4`)

---

## 1\. What is OpenU Quest (Operating Systems 20594)?

**OpenU Quest** is a mobile-first, gamified, 100%-offline-core educational application (\$0.00 student cost) built specifically for the Open University of Israel flagship course **Operating Systems (20594)**:

- **91-Node 3D Bottom-to-Top Climbing Path:** Progress from `1.1` at the base to `10.F` at the summit with **100% Free Jump**, a Chapter Elevator, and 91 unit-specific character action buttons.  
- **5-Character Cumulative Vertical Dialogue Feed:**  
  1. **Avital** — Opens every subchapter with clear, intuitive explanations.  
  2. **Yair** — Deepens the explanation with C/POSIX/xv6 examples and real OpenU exam traps.  
  3. **Maayan** — Guides 61 interactive pure-white (`#ffffff`) simulations, 304 micro-videos, and 10 kinetic 720p chapter animations.  
  4. **Dino** — Warm-up questions and quick conceptual checks.  
  5. **Prof. Yossi** — Deep exam mastery across 258 verified questions and 36 past exam papers (including 48 fully repaired exam MCQs).  
- **Music, Sound & Natural Voice Studio:** Web Audio API master bus with EQ, Compressor/Limiter, 20% Auto-Ducking, 40 natural `1.0x` voice profiles (`v10.5`), and a 203-term OS pronunciation dictionary.  
- **Advanced Pedagogy Engine:** **FSRS-6** spaced repetition, **65** Active Discovery micro-questions, and **24 Tap-to-Code labs** (C / POSIX / xv6).  
- **Lean Production Architecture:** Zero forced local AI model downloads, Vite Lazy Chunks (max single file 2.90MB, well under Cloudflare Pages' 25 MiB cap), hardened Supabase backend, and Android Studio / Capacitor support.

---

## 2\. Canonical 3-Folder Root Structure (Mirroring Project Magen)

The project root contains **exclusively 3 canonical folders** — zero loose root files, zero mixing of legacy waves, documentation, and active production builds:

| \# | Folder Name | Drive ID | Role & Strict Rule |
| :---- | :---- | :---- | :---- |
| **01** | `01-Production-Final-Release` | `1DohbPRaTGqAdJG8CJNxS5drjqIvpdYEi` | **Active & Latest Production Files Only** — The live 91-node offline app, Android Studio project, latest Vite dev repo, v10.3 polish & voices modules, v10.5 Natural Voice Studio, Maayan Kinetic 720p v2 videos, and `PRODUCTION-MANIFEST.json`. **Zero docs or legacy versions allowed here.** |
| **02** | `02-Archive-Previous-Versions-And-Sources` | `1546cEjPme1bk4-eaBoterHlaqLLRWMpO` | **Complete Historical Archive (Zero Deletions\!)** — Stages 1–3, v6, v8, v9, v10.0, superseded v10.1–v10.3 artifacts, v1 Maayan videos, loose root media/duplicates, and the paused v11 multi-course hub. |
| **03** | `03-Architecture-Docs-QA-And-Examples` | `17zjMv_xQ1IXRZSzLNlr9eUw-GsXfeKZ8` | **Documentation, Architecture, READMEs, Diagrams & QA Hub** — Divided into `01-Hebrew-Documentation-עברית`, `02-English-Documentation-English`, and `03-Historical-Specs-QA-And-Wave-Prompts`. |

---

## 3\. Quick Start — v11.0-UNIFIED Production Assets

All `v10.1-FINAL`, `v10.3 Ultra-Polish`, `v10.5 40 Natural Voices (1.0x)`, `Maayan Kinetic 720p v2` videos, Wave 10 interactive modules, and modern Android Studio 2026.2.2 tooling are unified in `01-Production-Final-Release`:

| Goal / Platform | Asset in `01-Production-Final-Release` | How to Run |
| :---- | :---- | :---- |
| **Android Studio Build & Run (Recommended)** | `OpenU-Quest-Android-Studio/` (Gradle 9.1.0, AGP 8.13.0, SDK 36, JBR 25) | Open directly in Android Studio (`File -> Open`), wait for Gradle Sync, and click **Run ▶**. Includes `WebViewAssetLoader` HTTPS + Range MP4 streaming, Native Hebrew TTS Bridge, Haptics, `EdgeToEdge`, and Predictive Back. |
| **Direct Android APK Install** | `OpenU_Quest_OS20594_v11_0_UNIFIED_Debug.apk` (28.08 MB) | Install via `adb install -r` or directly on Android 7.0+ (API 24–36). Live-verified on Android 16 Emulator (`Medium_Phone_API_36.1`) with 0 crashes and 0 JS errors. |
| **Instant Browser Run (100% Offline)** | `OpenU_Quest_OS20594_v11_0_UNIFIED_Offline_App.html` (9.93 MB) | Double-click in Chrome/Edge/Safari. Includes all 28 modules, 22 bundles, 40 natural voices, 65 Active Discovery prompts, 24 code labs, and FSRS-6 League Dashboard. |
| **Canonical Release Manifest** | `PRODUCTION-MANIFEST.json` | Machine-readable v11.0 release manifest and 17/17 QA verification report. |

---

## 4\. v11.0-UNIFIED Consolidation Summary (Dec 2, 2026)

- Superseded `v10.1`, `v10.3`, `v10.5` archives and standalone videos were moved cleanly to `02-Archive-Previous-Versions-And-Sources/Archive-v10.1-to-v10.5-Superseded-2026-12-02/` (zero deletions).
- Fixed 78 topic titles leaking raw `<span dir="ltr">` tags, aligned all 10 chapter titles to the official OpenU 20594 Tanenbaum syllabus order, and wired all Wave 10 modules end-to-end.