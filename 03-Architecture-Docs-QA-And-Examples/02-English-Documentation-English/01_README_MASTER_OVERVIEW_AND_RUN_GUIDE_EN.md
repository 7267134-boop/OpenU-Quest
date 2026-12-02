# OpenU Quest — Master Overview, 3-Folder Governance Map & Run Guide (Operating Systems 20594\)

**Reorganization & Verification Date:** November 30, 2026  
**Google Drive Root Folder:** `OpenU Quest - ארכיטקטורת אפליקציית לימוד ומשחקים (אוניברסיטה פתוחה)` (`19IxyRujuvgQVQZVzlheq4JhBPjT8U0Z0`)  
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

## 3\. Quick Start — Which File to Run?

| Goal / Platform | File in `01-Production-Final-Release` | How to Run |
| :---- | :---- | :---- |
| **Instant Browser Run (Desktop / Mobile, 100% Offline)** | `OpenU_Quest_OS20594_v10_1_FINAL_Offline_App_HTML.zip` (7.04 MB ZIP / 9.31 MB HTML) | Extract and double-click the `.html` file in Chrome/Safari/Edge. Zero server or internet required. |
| **Web Development & Cloudflare Pages Deploy** | `OpenU_Quest_OS20594_v10_3_ULTIMATE_Web_Repo.zip` (6.74 MB, 84 files) | Extract, run `npm install && npm run dev` (do not open `index.html` directly over `file://` due to browser CORS). |
| **Android App Build (APK / AAB)** | `OpenU_Quest_OS20594_v10_1_FINAL_Android_Studio_Project.zip` (7.10 MB) | Extract, open `android/` in Android Studio, wait for Gradle Sync, and click **Run ▶**. |
| **Natural 40-Voice Studio Preview (1.0x)** | `OpenU_Quest_v10_5_Natural_1x_Voice_Studio.html` (1.09 MB) | Double-click in browser to preview the latest v10.5 kinetic voices. |
| **Maayan 720p Kinetic Chapter Videos (v2)** | `Maayan_Kinetic_720p_Animations_v2_Ch01_to_Ch10` (10 MP4s) | Play `ch01_kinetic_720p.mp4` through `ch10_kinetic_720p.mp4` (Nov 24, 2026). |

---

## 4\. Deliberation Matrix (Choosing One Single Active Dev Master)

To converge on **one single canonical active development file**, the following candidates are highlighted for final selection:

1. **`v10.1-FINAL Offline HTML` vs. `v10.3-ULTIMATE Web Repo` vs. `v10.1-FINAL Web Repo`:**  
   - **`v10.1 Offline HTML`** is the newest QA-verified complete single-file app (91/91 nodes pass, 0 crashes, 100% OS 20594), paired with `v10.1 Android Studio`.  
   - **`v10.3 ULTIMATE Web Repo`** is 30 minutes newer with `w10_3` polish & voices, but has no compiled offline HTML/Android bundle yet and contains `other_courses_pack.json` (3.04 MB).  
   - **`v10.1 Web Repo`** (archived in `02-Archive/Archive-v10.0-to-v10.3-Superseded-Files-2026-11-30`) is strictly 20594-only.  
2. **Optional Unification (`v10.6-UNIFIED`):** Merge `v10.5 Voice Studio`, `Maayan Kinetic v2`, and `v10.3` animation polish into one single master Offline HTML \+ Lean 20594 Vite Repo.