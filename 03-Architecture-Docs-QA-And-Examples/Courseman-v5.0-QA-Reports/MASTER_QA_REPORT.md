# דוח QA, פורנזיקה, CI/CD ופריסה חיה (Production) — Courseman v5.0 (11 קורסי או"פ)

- **סטטוס פריסה:** **DEPLOYED & VERIFIED LIVE (`overallOk: true`)**
- **תאריך הפקת דוח (UTC):** `2026-12-25T12:19:15.823879+00:00`
- **מועד אימות Production חי (UTC):** `2026-12-25T12:16:46.153229+00:00`
- **ציון שערי QA:** **`77/77` PURE PASS (`11/11 GO`, `0 FAIL`, `0 WARN`)**
- **גיבוי D1 לפני העלאה:** `C:\Courseman_v5_Workspace\platform\cloudflare-backend\backup_pre_v50.sql` (`94,307` bytes)
- **D1 Migration Bookmark:** `00000049-00000006-0000514c-149e92fc58316df34412df3a2455340e`
- **אימות החרגת `20476`:** `0` אזכורים / `0` קבצים / `0` שורות ב-D1 Production (ו-`0` ב-D1 מקומי)
- **קורסי ידע כללי (GK):** `v4.2.0` ללא שינוי (`55` שורות ב-Production, טווח גרסאות `0.9.0`–`1.0.0`; מקומית `55 -> 55`, `unchanged=True`)
- **אימות SHA-256 ל-ZIPs ו-Shards (Gate 1):** `11/11` ZIPs תואמים בייט-לבייט | `98/98` קובצי קול מאומתים מול מניפסט
- **סה"כ קריינות (Gate 3 `ffprobe`):** `98` shards | `7006` קליפים | `2153.4` דקות (~`35.9` שעות) | פגומים: `0` | קצרים (`<=0.3s`): `0` | מהירים (`>4.5 w/s`): `0`
- **נפח כולל ב-R2 (11 קורסים):** `260.31 MB` (Core: `26.00 MB`, Audio: `234.31 MB`)
- **Shell OTA חי ב-R2:** `v5.0.0` build `11` (`9` קבצים, `1028.8 KB`, HTTP `200`)
- **צילומי מסך Playwright E2E:** `104` קבצים ב-`C:\Courseman_v5_Workspace\qa-screenshots\` | Hub Smoke: `True` (`mobile_portrait` (`overflow=0px`, `ok=True`), `mobile_landscape` (`overflow=0px`, `ok=True`), `desktop` (`overflow=0px`, `ok=True`))

## טבלת Go / No-Go — 11 קורסים × 7 שערי בדיקה (`77/77` PASS)

| קורס | שם | גרסה | G1 קריפטו | G2 תוכן | G3 אודיו | G4 בחינות/LaTeX | G5 גרפיקה/מעבדות | G6 Playwright | G7 CI/CD+D1 | החלטה |
|---|---|---|---|---|---|---|---|---|---|---|
| `20594` | OS | `v22.2.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20940` | Cyber | `v6.2.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20906` | OOP | `v3.1.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20905` | PL | `v2.2.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20948` | Networks | `v3.1.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20604` | CompModels | `v2.0.2` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20474` | Infi1 | `v2.3.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20475` | Infi2 | `v2.2.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20229` | LinAlg2 | `v2.1.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20109` | LinAlg1 | `v2.0.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |
| `20551` | AI | `v3.1.0` | PASS | PASS | PASS | PASS | PASS | PASS | PASS | **GO** |

## התאמה ויישור קו מול שיחה כפולה (`4778f443-4325-4c0f-85b3-6368d13c2a16`)

| פרמטר | שיחה קודמת `4778f443` | שיחה זו `a5632982` |
|---|---|---|
| כתיבות ל-Production לפני האישור המפורש | `0` (אומת מול D1 חי לפני הפריסה) | `0` (אומת מול D1 חי לפני הפריסה) |
| TTS לקליפים מהירים | נכשל על מודל ישן `gemini-2.5-flash-preview-tts` (`22` קליפים נותרו מהירים) | **22/22 תוקנו ואומתו ב-`ffprobe`** (`0` חריגות מעל `4.5 w/s`) |
| Gate 4 (`renderLatexExpr`) | באג בחילוץ Regex יצר false positives | תוקן מחלץ `extractBlock`; `compileError: null` ב-`11/11` |
| Gate 5 (Widgets / SVGs) | באג IIFE יצר false positives | בדיקה עם קומפיילר `mountInteractiveWidget` אמיתי; `0` שגיאות ב-`11/11` |
| קורס `20475` (`bidiRe`) | הושאר כ-`NO-GO` | תוקן עם `String.raw`; `pageErrors = 0` ב-Playwright |
| תוצאה סופית ופריסה | ללא פריסה | **בנייה נקייה מ-Drive + `77/77 PURE PASS` + פריסה חיה אחת נקייה ומאומתת** |

## סיכום מלא של התיקונים שבוצעו (לפני אימות 77/77)

> *הערה טכנית:* קובצי ה-JSON של סקריפטי התיקון (`fix_20551_report.json` ו-`perfection_fixes_report.json`) נשמרו לאחר ריצה אידמפוטנטית שנייה עבור השדות שאינם TTS, ולכן מציגים שם `0` על שדות שכבר תוקנו בריצה הראשונה (אבל שומרים את כל 19+3 קליפי ה-TTS שתוקנו). להלן הסיכום המלא של התיקונים שהוחלו ואומתו בפועל:

1. **קורס `20551` (`v3.0.0 -> v3.1.0`):**
   - עטיפת **`10`** בלוקי `<pre>` לא-עטופים ב-`examsHub` (מצב סופי: `24/24` עטופים, `0` לא-עטופים).
   - שדרוג **`58/58`** `nodeBadges` מ-`160x160` ל-`192x192` WebP.
   - נרמול **`15`** תורות `d5` ל-`avital` (`141/141` ברצף הקנוני של 6 תורות).
   - שדרוג אינטראקטיביות **`topicMicroSims:7.4_t2`** (גלילה אופקית, בורר אסטרטגיה וצעדי הוכחה) — אומת ב-Playwright:
     - Desktop (`1280x800`): `strategyChanged=True`, `stepAdvanced=True`, `overflow=0px`, `consoleErrors=0`, `pageErrors=0`
     - Mobile (`390x844`): `strategyChanged=True`, `stepAdvanced=True`, `overflow=0px`, `consoleErrors=0`, `pageErrors=0`
   - סינתוז מחדש של **`3`** הקליפים המקוריים המהירים (`6.4__t1__d2`: `5.93 -> 1.66 w/s`, `6.4__t2__d4`: `7.72 -> 1.78 w/s`, `11.2__t2__d5`: `6.19 -> 1.71 w/s`) ב-`gemini-3.8-flash-tts`.
2. **קורס `20475` (`v2.2.0`):**
   - תוקנה שגיאת זמן-ריצה ב-`bidiRe` (`r2-ready-packs/course-20475/app/app.js` שורות 316–319) ע"י המרה ל-`String.raw`. אומת עם `node --check`, בדיקת RegExp חיה (`REGEX_OK: ["[0, 1]","1/2","f(x) = x^2"]`) ו-Playwright (`pageErrors = 0`).
3. **כל `19` קליפי האודיו המהירים הנוספים (`22/22` סה"כ):**
   - סונתזו מחדש ואוזנו ב-loudnorm (`-16 LUFS`, 24kHz mono 16k MP3) בקורסים `20109` (`2`), `20229` (`13`) ו-`20551` (`4`) תוך שמירת סכמת ה-shard של כל קורס ומפת הקולות המדויקת (`avital=Sulafat`, `yair=Puck`, `maayan=Zephyr`, `yossi=Orus`, `dino=Achird`).
   - חלוקת מודלים: `9` קליפים ב-`gemini-3.8-flash-tts`, `11` קליפים ב-`gemini-3.8-flash-lite-tts`, ו-**`2` הקליפים האחרונים ב-`20551` (`4.4__t1__d0`: `1.87 w/s`, `9.4__t0__d2`: `1.61 w/s`) ב-`gemini-3.1-flash-tts-preview`** לאחר מיצוי מכסת ה-Free Tier היומית של מודלי `3.8`. כולם עברו `ffprobe` (`0` חריגות מעל `4.5 w/s`).
4. **Gate 4 (`<pre>` ו-LaTeX):**
   - נעטפו **`301`** בלוקי `<pre>` ב-`20906` ו-**`479`** ב-`20905` (סה"כ **`790`** יחד עם `10` ב-`20551` → **`0` לא-עטופים בכל 11 הקורסים**).
   - שודרג `renderLatexExpr` ב-`20551` ונוקה LaTeX חשוף ב-`20594`, `20940`, `20906`, `20474`, `20109`, `20551` (תוך שימור נתיבי Windows ב-`20940` וסמן האוטומט `ב-$$` ב-`20604`).
   - מצב סופי: `postLeaks=0`, `runtimeErrors=0`, `compileError: null` ב-`11/11`.
5. **Gate 5 (גרפיקה, SVG ומעבדות `1.F`–`X.F`):**
   - תוקנו SVGs ו-BiDi ב-`20594` (`183`), `20940` (`146` dup `style`), `20906` (`5`), `20948` (`1`), `20551` (`6`).
   - מצב סופי: `dupAttrs=0`, `malformedXml=0`, `missingDir=0`, `widgetJsErrors=0`, **`100%` מ-`nodeBadges` ברזולוציית `192×192`**, `maayanNoQ=0`.
6. **Platform Hub (`platform/frontend/app.js`):**
   - עודכנו **רק** `11` הרשומות האקדמיות ב-`FALLBACK_CATALOG` לגדלי וגרסאות v5.0 (כל רשומות GK ללא שינוי). בדיקת Playwright Smoke עברה `3/3` רזולוציות (`0px` overflow, `0` errors).
7. **Gate 7 (Manifests ו-D1 מקומי):**
   - **`20906`:** הוסר מצביע ישן `v3_0_0` (`before=True -> after=False`).
   - **`20604`:** תוקן `totalFiles` (`before=18/0 -> after=18/18`).

## סיכום פריסת Production ואימות חי (`production_deploy_verification.json`)

- **גיבוי חובה לפני פריסה:** `C:\Courseman_v5_Workspace\platform\cloudflare-backend\backup_pre_v50.sql` (`94,307` bytes)
- **העלאה ל-Cloudflare R2 (`courseman-content`):** `11/11` קורסים + `App Shell v5.0.0` (`build 11`, `9` קבצים, `1028.8 KB`)
- **מיגרציה ל-D1 Production (`courseman-db`):** `migrations/0011_update_academic_v50.sql` (`11` שורות עודכנו, bookmark `00000049-00000006-0000514c-149e92fc58316df34412df3a2455340e`)
- **בדיקת שלמות חיה:** `academic=11/11`, `mismatches=0`, `20476=0`, `GK=55` (`0.9.0`–`1.0.0`), `localDiskSha256Mismatches=0`
- **Shell Manifest API חי:** HTTP `200` (`ok=True`)

| קורס | שם | גרסה חיה | סטטוס API | קבצים | Core (Bytes) | Audio (Bytes) | אימות חי |
|---|---|---|---|---|---|---|---|
| `20594` | OS | `v22.2.0` | HTTP `200` | `21` | `3,105,098` | `37,195,299` | PASS |
| `20940` | Cyber | `v6.2.0` | HTTP `200` | `19` | `2,469,054` | `34,702,356` | PASS |
| `20906` | OOP | `v3.1.0` | HTTP `200` | `20` | `2,544,689` | `30,930,172` | PASS |
| `20905` | PL | `v2.2.0` | HTTP `200` | `19` | `1,771,438` | `16,096,284` | PASS |
| `20948` | Networks | `v3.1.0` | HTTP `200` | `18` | `1,723,015` | `26,384,454` | PASS |
| `20604` | CompModels | `v2.0.2` | HTTP `200` | `18` | `2,817,876` | `13,691,131` | PASS |
| `20474` | Infi1 | `v2.3.0` | HTTP `200` | `19` | `2,131,949` | `12,053,681` | PASS |
| `20475` | Infi2 | `v2.2.0` | HTTP `200` | `18` | `2,317,872` | `9,386,990` | PASS |
| `20229` | LinAlg2 | `v2.1.0` | HTTP `200` | `22` | `2,745,603` | `18,071,892` | PASS |
| `20109` | LinAlg1 | `v2.0.0` | HTTP `200` | `23` | `2,914,930` | `21,245,401` | PASS |
| `20551` | AI | `v3.1.0` | HTTP `200` | `22` | `2,718,085` | `25,934,925` | PASS |
