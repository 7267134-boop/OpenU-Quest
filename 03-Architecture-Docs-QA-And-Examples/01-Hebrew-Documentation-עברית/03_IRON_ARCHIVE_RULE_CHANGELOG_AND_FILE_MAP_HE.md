# חוק הברזל האוניברסלי לשמירת קבצי עבר, יומן שינויים (v1–v10.5) ומפת העברת הקבצים

**תאריך תחולה:** 30 בנובמבר 2026  
**תחולה:** חל באופן גורף על פרויקט **OpenU Quest (20594)**, על פרויקט **מגן (Magen)** ועל **כל תיקייה ופרויקט ב-Google Drive**.

---

## 1\. חוק הברזל האוניברסלי לניהול קבצי עבר (ZERO-DELETION ARCHIVE IRON RULE)

> **כלל ברזל מחייב (אפס חריגות):**  
> בכל פעם שקובץ משונה, מעודכן, מתוקן או מוחלף בגרסה חדשה יותר — והופך בכך קובץ קודם ללא רלוונטי:  
> 

> 1. **אסור בתכלית האיסור** להשאיר את הקובץ הישן בתיקייה המקורית (`01-Production-Final-Release`).  
> 2. **אסור בתכלית האיסור** למחוק את הקובץ הישן או לדרוס אותו ללא גיבוי.  
> 3. **חובה להעביר את הקובץ הישן מיד** לתיקיית `02-Archive-Previous-Versions-And-Sources` תחת תת-תיקייה מתוייגת גרסה ותאריך (`Archive-vX.Y-YYYY-MM-DD`).  
> 4. **חובה לעדכן מיד** את `PRODUCTION-MANIFEST.json` בתיקייה `01` ואת מסמכי התיעוד ויומן השינויים בתיקייה `03` (מה השתנה, איך ולמה — What / How / Why).

### 5 כללי התשתית המשלימים (בדומה לפרויקט מגן)

1. **3 תיקיות קנוניות בלבד בשורש:** `01-Production-Final-Release`, `02-Archive-Previous-Versions-And-Sources`, `03-Architecture-Docs-QA-And-Examples`. אפס קבצים חופשיים בשורש.  
2. **טוהר מוחלט בתיקייה `01`:** אך ורק הקבצים העדכניים והרלוונטיים ביותר \+ `PRODUCTION-MANIFEST.json`. אפס README, אפס קבצי בדיקות ישנים, אפס גרסאות עבר.  
3. **נוהל ארכוב-ואז-קידום אטומי (Archive-Then-Promote):** קודם מעבירים את הגרסה היוצאת מ-`01` ל-`02/Archive-vX.Y-YYYY-MM-DD`, ורק לאחר מכן מציבים את הגרסה החדשה ב-`01`.  
4. **מניעת כפילויות (Exist Check):** לפני יצירת כל תיקייה או קובץ בדרייב, בודקים שאינם קיימים כבר.  
5. **תיעוד דו-לשוני מלא ב-`03`:** כל שינוי ארכיטקטוני מתועד ב-`01-Hebrew-Documentation-עברית` וב-`02-English-Documentation-English`.

---

## 2\. יומן שינויים מלא (Changelog — משלב 1 ועד ארגון 3 התיקיות)

| גרסה / שלב | תאריך | שינויים עיקריים | סטטוס נוכחי |
| :---- | :---- | :---- | :---- |
| **שלבים 1–3** | 14–15.11.2026 | מחקר 28 פלטפורמות, תוכנית אב, דאטה-בייס חינמי, 10 מנועי משחק ותוכן ראשוני ל-20594 | הועבר ל-`02-Archive` |
| **גלים 3–6 (v4–v6)** | 16–18.11.2026 | 61 תתי-פרקים, 61 סימולציות `#ffffff`, חיתוך דמויות RGBA, שביל Duolingo 3D ואב-טיפוס אנדרואיד | הועבר ל-`02-Archive` |
| **גלים 7–8 (v8.2 Flagship)** | 18–19.11.2026 | מפת טיפוס מלמטה-למעלה, זרם שיחה מצטבר (5 דמויות), 369 פוזות, 220 רקעים, 60 סרטונים \+ 10 MP4 | הועבר ל-`02-Archive` |
| **גל 9 (v9.0 — 10 סוכנים)** | 19–21.11.2026 | תיקון 48 שאלות בחינה, בועיות 5×5, 91 דמויות כפתור, אולפן קול עם Auto-Ducking, 304 מיקרו-סרטונים, מרכז הגדרות ומאמן 36 בחינות | הועבר ל-`02-Archive` |
| **גל 10 (v10.0-FINAL)** | 20.11.2026 | מעבר ל-Vite Lean Chunks, FSRS-6, 65 גילוי אקטיבי, 24 מעבדות קוד C/POSIX/xv6, Supabase מוקשח, 0 מודלים מקומיים | הוחלף ע"י v10.1 ➔ ב-`02-Archive` |
| **v10.1-FINAL** | 23.11.2026 | תיקון קריסת 91/91 שלבים (`isOpeningNode`), לחיצה על כל הכרטיס, תיקון כפתור ליגה, אפיית 48 שאלות בחינה, תיקון BiDi ו-Dock רספונסיבי | הוחלף ע"י v11.0 ➔ `02-Archive/Archive-v10.1-to-v10.5-Superseded-2026-12-02` |
| **v10.2 & v10.3** | 23.11.2026 | אולפני קול v10.2/v10.3, ריפו `v10_3_ULTIMATE_Web_Repo`, מודול ליטוש אנימציות `w10_3`, בנק קולות אנושיים `w10_3` | מודול הליטוש אוחד ב-v11.0; קבצי המקור ב-`02-Archive` |
| **v10.5 KINETIC** | 24.11.2026 | אולפן 40 הקולות הטבעיים (`1.0x`) \+ 10 סרטוני `Maayan_Kinetic_720p_Animations_v2` | אוחדו במלואם ב-v11.0; קבצי המקור הועברו ל-`02-Archive/Archive-v10.1-to-v10.5-Superseded-2026-12-02` |
| **ארגון מחדש ל-3 תיקיות** | 30.11.2026 | פירוק הבלגן בשורש ובתיקייה 10, הקמת 3 תיקיות קנוניות (01/02/03), תיעוד עומק עברית+אנגלית, דיאגרמות ו-`PRODUCTION-MANIFEST.json` | הושלם ואומת (0 מחיקות) |
| **v11.0-UNIFIED Android Studio** | 02.12.2026 | איחוד מלא של v10.1 + ליטוש v10.3 + 40 קולות טבעיים v10.5 + 10 סרטוני 720p MP4 + חיווט מלא של Active Discovery (65), Tap-to-Code, Opt-In Cloud AI ודשבורד FSRS-6/Ghost Duels; תיקון 78 כותרות `<span` וסדר 10 פרקי Tanenbaum; פרויקט Android Studio שלם (Gradle 9.1.0, AGP 8.13.0, SDK 36, JBR 25, WebViewAssetLoader HTTPS Range, Android Native Hebrew TTS, Haptics, EdgeToEdge, Predictive Back); בניית APK (28.08MB) ואימות חי על אמולטור Android 16 (17/17 QA, 0 שגיאות) | **פעיל וקנוני ב-`01-Production-Final-Release`** |

---

## 3\. מפת העברת קבצים מלאה (לפני ➔ אחרי, 30.11.2026)

| פריט מקורי | מיקום חדש קנוני | נימוק (מה / למה) |
| :---- | :---- | :---- |
| `OpenU_Quest_OS20594_v10_1_FINAL_Offline_App_HTML.zip` | `01-Production-Final-Release` | אפליקציית ההרצה האופליין המלאה והמאומתת ביותר (91/91 שלבים, 0 קריסות) |
| `OpenU_Quest_OS20594_v10_1_FINAL_Android_Studio_Project.zip` | `01-Production-Final-Release` | פרויקט Android Studio העדכני ביותר |
| `OpenU_Quest_OS20594_v10_3_ULTIMATE_Web_Repo.zip` | `01-Production-Final-Release` | ריפו הפיתוח העדכני ביותר (v10.3 ULTIMATE) — מסומן גם להכרעה מול v10.1 Web Repo |
| `w10_3_ultra_polish_animations_and_games.module.js` \+ `w10_3_real_human_voices_bank.json` | `02-Archive/.../Archive-v10.0-to-v10.3-Superseded-Files-2026-11-30` (ומודול הליטוש אוחד לתוך `v11.0`) | נשמר בארכיון ומוטמע כמודול #28 בתוך אפליקציית `v11.0-UNIFIED` |
| כל קבצי `v10.1`, `v10.3`, `v10.5` ותיקיית `Maayan_Kinetic_720p_Animations_v2_Ch01_to_Ch10` | `02-Archive/.../Archive-v10.1-to-v10.5-Superseded-2026-12-02` | ארכוב אוטומטי מ-`01` ב-02.12.2026 לאחר איחוד מלא והרצה מאומתת של `v11.0-UNIFIED` (0 מחיקות) |
| `OpenU-Quest-Android-Studio/` + `OpenU_Quest_OS20594_v11_0_UNIFIED_Debug.apk` + `OpenU_Quest_OS20594_v11_0_UNIFIED_Offline_App.html` | `01-Production-Final-Release` | גרסת הייצור המאוחדת היחידה והקנונית (v11.0-UNIFIED) ל-Android Studio 2026.2.2 ולדפדפן |
| `OpenU_Quest_v10_5_Natural_1x_Voice_Studio.html` | `01-Production-Final-Release` | אולפן הקולות העדכני ביותר (24.11.2026), מחליף v10.2 ו-v10.3 |
| `Maayan_Kinetic_720p_Animations_v2_Ch01_to_Ch10` | `01-Production-Final-Release` | 10 סרטוני ה-720p הקינטיים העדכניים (24.11.2026), מחליף את תיקיית v1 |
| תיקיות `שלב 1`, `שלב 2`, `שלב 3`, `04`–`09` | `02-Archive-Previous-Versions-And-Sources` | שמירת כל ההיסטוריה והמקורות של שלבים 1–9 והאב v11 המושהה (0 מחיקות) |
| קבצי `v10.0`, `v10.1 Web Repo`, `v10.2/v10.3 Previews`, `Maayan v1 Videos`, `run_openu_quest_full_qa_suite.mjs` | `02-Archive/.../Archive-v10.0-to-v10.3-Superseded-Files-2026-11-30` | גרסאות קודמות שהוחלפו בגרסאות חדשות יותר (0 מחיקות) |
| 3 קבצי `cinema_videos_*`/`explainer_videos_*` \+ עותק כפול של `00_OPENU_QUEST_COMPLETE...` | `02-Archive/.../Archive-Loose-Root-Media-And-Duplicates-2026-11-30` | ניקוי השורש מקבצי גלם וכפילות (0 מחיקות) |
| `README_OPENU_QUEST_v10_1_FINAL_HE.md` \+ `00_OPENU_QUEST_COMPLETE_PROJECT_DOCUMENTATION_v1_TO_v10.md` \+ 4 מסמכי עברית חדשים | `03-Architecture-Docs-QA-And-Examples/01-Hebrew-Documentation-עברית` | ריכוז כל התיעוד והארכיטקטורה בעברית |
| 4 מסמכי אנגלית חדשים (README, Architecture, Iron Rule/Map, Visual Diagrams) | `03-Architecture-Docs-QA-And-Examples/02-English-Documentation-English` | תיעוד מקביל מלא ומפורט באנגלית |
| 15 מסמכי `00_OpenU_Quest_Wave*` ודוחות ה-QA (`v10`, `v10.1`) | `03-Architecture-Docs-QA-And-Examples/03-Historical-Specs-QA-And-Wave-Prompts` | שמירת כל האפיונים, הפרומפטים ודוחות האימות במקום אחד מסודר |

