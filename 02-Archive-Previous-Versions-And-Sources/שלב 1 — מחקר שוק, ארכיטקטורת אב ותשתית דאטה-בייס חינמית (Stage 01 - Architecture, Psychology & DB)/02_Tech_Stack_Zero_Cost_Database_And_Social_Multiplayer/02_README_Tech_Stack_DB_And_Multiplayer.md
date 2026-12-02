# 🗄️ OpenU Quest — תיקייה 02: ארכיטקטורת דאטה-בייס תלת-שכבתית (\$0 Cost), FSRS-5, סנכרון CRDT ומולטיפלייר 1v1 (`README.md`)

ברוכים הבאים למאגר הקוד והתיעוד ההנדסי של **תיקייה 02 (`02_Tech_Stack_Zero_Cost_Database_And_Social_Multiplayer`)** בפרויקט **OpenU Quest** של יאיר קורצמן.

## 1\. תקציר מנהלים הנדסי

- **ממשק אפליקציית מובייל ייעודי (`openu_quest_02_mobile_app.html`)**: מעטפת מערכת אפליקציה ממוקדת (Mobile App Shell) עם בורר 6 קורסים של האו"פ, מד לבבות חכמים, מתג מצב טיסה חי (Offline/Online), ו-5 מסכי ליבה בניווט תחתון.  
- **8 טבלאות מקומיות ב-Dexie.js (`src/core/db.local.js`)**: `profile`, `questProgress`, `fsrsCards`, `examAttempts`, `achievements`, `socialCache`, `syncQueue`, `contentCache`.  
- **מיזוג CRDT דטרמיניסטי (`public.merge_chapters_max_stars`)**: פותר קונפליקטים בין מכשיר האנדרואיד למחשב ה-Windows 11 באופליין על ידי שמירת שיא הכוכבים `MAX(old_stars, new_stars)` לכל תת-פרק.  
- **5 ליגות סמסטר שבועיות \+ קודי חברים \+ דו-קרב 1v1 דו-מצבי**: תומך גם ב-**Ghost Replay Duel** אסינכרוני (2 כתיבות SQL בלבד) וגם ב-**Live Broadcast Duel** סינכרוני (0 כתיבות דיסק דרך WebSockets).  
- **חבילת בדיקות RITE אוטומטית (`tools/rite_test_suite_02.mjs`)**: 8 מבדקים אוטומטיים המאמתים את כל מתמטיקת ה-FSRS-5, מיזוג ה-CRDT, בידוד הקורסים וקיבולת ה-500MB ב-Supabase.

>   
> לקריאת מדריך ההרצה המלא, שלבי המימוש, מחזורי ה-RITE ודיאגרמות הארכיטקטורה — פתחו את הקובץ **`INSTRUCTIONS.md`** או עברו למסך **"📘 הוראות, RITE וקוד"** בתוך האפליקציה `openu_quest_02_mobile_app.html`.