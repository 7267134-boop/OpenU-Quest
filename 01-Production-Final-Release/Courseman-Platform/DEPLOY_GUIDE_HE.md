# מדריך הקמה וחיבור מלא — פלטפורמת קורסמן על Cloudflare (D1 + R2 + Workers + Pages)

## 1. למה Cloudflare הוא הפתרון החינמי הטוב ביותר עבור קורסמן?

עבור אפליקציה מרובת קורסים שבה כל קורס כולל חבילות שמע עשירות (~46 MB לקורס) וכמה מאות סטודנטים:

| שירות | אחסון קבצים + תעבורה (Egress) | מסד נתונים חינמי | השהיה בחוסר פעילות? | מתאים ל-OTA ללא חנות? |
| --- | --- | --- | --- | --- |
| **Cloudflare (R2 + D1 + Workers + Pages)** | **10 GB אחסון + $0 תעבורה (ללא הגבלת Egress!)** | **D1 SQLite: 5 GB, 5M קריאות/יום, 100K כתיבות/יום** | **לא! פעיל 24/7** | **מצוין (100% חינמי)** |
| Supabase Free | 1 GB אחסון, 2 GB Egress בלבד (נגמר אחרי ~40 הורדות!) | 500 MB PostgreSQL | כן — מושהה אחרי 7 ימי חוסר פעילות | מוגבל תעבורה |
| Firebase Spark | 5 GB אחסון, 1 GB/יום הורדות | 1 GB Firestore (50K קריאות/יום) | לא | מוגבל תעבורה |

**מסקנה:** שילוב **Cloudflare R2** (להורדת חבילות הקורסים והקולות ב-`$0` תעבורה) + **Cloudflare D1** (למשתמשים, סנכרון התקדמות וטבלאות דירוג לפי קורס/כללי/תקופה/חוק) + **Cloudflare Workers & Pages** הוא הפתרון החזק והמשתלם ביותר, ומאפשר לעדכן קורסים ולהוסיף קורסים חדשים **בלי להעלות מחדש לחנות האפליקציות (Google Play / App Store)**.

---

## 2. מבנה החבילה שקיבלתם (`Courseman_Platform_Cloudflare_v1.0.zip`)

1. `cloudflare-backend/wrangler.toml` — הגדרות ה-Worker וחיבורי `DB` (D1) ו-`CONTENT_BUCKET` (R2).
2. `cloudflare-backend/migrations/0001_init_schema.sql` — סכמת בסיס הנתונים המלאה (`users`, `courses`, `user_course_progress`, `xp_events`, ואינדקסים מהירים לטבלאות דירוג).
3. `cloudflare-backend/src/index.js` — שרת ה-API המלא (הרשמה/התחברות/אורח עם PBKDF2 + JWT, קטלוג קורסים, הזרמת חבילות מ-R2, סנכרון התקדמות וטבלאות מובילים).
4. `cloudflare-backend/scripts/publish_course_to_r2.mjs` — סקריפט פרסום בפקודה אחת המחשב `SHA-256` לכל קובץ, בונה `course-manifest.json` ומעלה ל-R2.
5. `frontend/` — מסך הבית המודולרי של **קורסמן** (`index.html`, `styles.css`, `app.js`, `coursePackManager.js`, `manifest.webmanifest`, `icons/`).
6. `r2-ready-packs/course-20594/course-manifest.json` — מניפסט OTA מוכן מראש עבור **מערכות הפעלה 20594 (v17.0)**.

---

## 3. שלב-אחר-שלב: חיבור והעלאה לאוויר ב-10 דקות

### שלב א׳ — הכנת חשבון Cloudflare ו-Wrangler
1. פתחו חשבון חינמי ב-[dash.cloudflare.com](https://dash.cloudflare.com) והפעילו את **R2** בתפריט הצד (דורש אימות אמצעי תשלום אך שכבת החינם של 10 GB ו-`$0` Egress היא חינמית לחלוטין).
2. התקינו Node.js 18+ במחשב והתחברו ל-Cloudflare מהטרמינל בתוך תיקיית `cloudflare-backend`:
```bash
npm install -g wrangler
wrangler login
```

### שלב ב׳ — יצירת מסד הנתונים (D1) והרצת הסכמה
```bash
cd cloudflare-backend
wrangler d1 create courseman-db
```
- העתיקו את ה-`database_id` שהודפס בטרמינל והדביקו אותו במקום `REPLACE_WITH_YOUR_D1_DATABASE_ID` בתוך `wrangler.toml`.
- כעת הריצו את יצירת הטבלאות והאינדקסים בענן:
```bash
wrangler d1 execute courseman-db --remote --file=./migrations/0001_init_schema.sql
```

### שלב ג׳ — יצירת דלי האחסון (R2) והגדרת מפתח JWT
```bash
wrangler r2 bucket create courseman-content
wrangler secret put JWT_SECRET
```
*(הזינו מחרוזת אקראית חזקה בת 32+ תווים כשתתבקשו).*

### שלב ד׳ — העלאת שרת ה-API (Worker)
```bash
wrangler deploy
```
בסיום תקבלו כתובת חיה, למשל: `https://courseman-api.<your-subdomain>.workers.dev`.
בדקו שהיא חיה בדפדפן בכתובת `/api/health`.

### שלב ה׳ — העלאת חבילת הקורס "מערכות הפעלה 20594 (v17.0)" ל-R2
חלצו את `Courseman_OpenU_OS20594_v17_0_FINAL_Modular_Web_PWA.zip` לתיקייה מקומית (למשל `../v17_pwa`) והריצו פקודה אחת:
```bash
node scripts/publish_course_to_r2.mjs --course 20594 --version 17.0.0 --dir ../v17_pwa --bucket courseman-content
```
הסקריפט יחשב `SHA-256` לכל קובץ (ליבה + 10 חבילות שמע `voiceCh01..voiceCh10`), ייצור `course-manifest.json` ויעלה הכול ל-R2!

### שלב ו׳ — פריסת מסך הבית (`frontend/`) ל-Cloudflare Pages
1. היכנסו ל-Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets** (או חברו ל-GitHub).
2. העלו את תיקיית `frontend/` (ואם תרצו שהקורס ירוץ ישירות מתוך אותו דומיין, הניחו את קבצי `v17_pwa` תחת `frontend/courses/20594/`).
3. פתחו את האתר, עברו ללשונית **☁️ חבילות ועדכוני OTA**, הדביקו את כתובת ה-Worker שלכם ולחצו **שמור וטען** — האפליקציה מחוברת כעת ל-D1 ול-R2!

---

## 4. איך מוסיפים קורס חדש או מעדכנים קורס בלי להעלות מחדש לחנות?

1. **עדכון תיקון או תוספת בקורס קיים (למשל `17.0.1`):**
   - מריצים שוב `publish_course_to_r2.mjs --course 20594 --version 17.0.1 --dir ...`
   - מעדכנים גרסה ב-D1:
     ```bash
     wrangler d1 execute courseman-db --remote --command="UPDATE courses SET latest_version='17.0.1', updated_at=strftime('%s','now') WHERE course_id='20594';"
     ```
   - בפעם הבאה שסטודנט פותח את האפליקציה, `CoursePackManager` משווה את ה-`SHA-256` של כל קובץ מול IndexedDB ומוריד **רק את הקבצים שהשתנו** (למשל 50 KB במקום 46 MB!).
2. **הוספת קורס חדש (למשל אלגברה לינארית `20109`):**
   - מריצים `publish_course_to_r2.mjs --course 20109 --version 1.0.0 --dir ../linear_algebra_pwa`
   - משנים ב-D1 את `status='available'` ואת `latest_version='1.0.0'` לשורה של `20109`.
   - הכרטיסייה של אלגברה לינארית הופכת אוטומטית לזמינה להורדה אצל כל המשתמשים **בלי שום עדכון אפליקציה בחנות!**

---

## 5. עדכון ממשק האפליקציה הפנימי (In-App Shell/UI OTA — שיטת העדכון הקבועה!)

החל מגרסה **`v3.0.1` (`versionCode 8`)**, עדכוני UI/UX, מסך הבית, תיקוני ממשק ופיצ'רים חדשים מופצים **ישירות מתוך האפליקציה בלחיצה אחת — ללא הורדת APK מחדש וללא יציאה לדפדפן** (בעלות `\$0` על Cloudflare R2 Free Tier):

1. מבצעים את השינויים בתיקיית `frontend/` (`index.html`, `styles.css`, `app.js`, `coursePackManager.js`).
2. מריצים פקודה אחת משורש הפרויקט:
   ```bash
   node scripts/release_shell_ota.mjs --version 3.0.2 --build 9 --notes "תיאור העדכון למשתמשים"
   ```
3. הסקריפט מבצע אוטומטית:
   - עדכון מספר הגרסה ושכפול מלא ל-Android `assets/public/`.
   - עדכון `APP_LATEST.shellVersion` ו-`shellBuild` ב-Cloudflare Worker.
   - הרצת כל בדיקות ה-CI (`node scripts/ci_verify.mjs`).
   - חישוב SHA-256 והעלאת `app-shell/*` (~524 KB) ל-Cloudflare R2 + פריסת Worker ואימות חי.
4. בפעם הבאה שמשתמש פותח את האפליקציה, מופיע לו באנר **✨ עדכון ממשק לקורסמן זמין** עם כפתור **🔄 עדכן ממשק עכשיו** — לחיצה אחת מורידה רק את הקבצים שהשתנו, מאמתת SHA-256, מחליפה אטומית ומרעננת את האפליקציה תוך ~2 שניות!
5. **מתי כן צריך APK חדש?** רק בשינוי נדיר בקוד Java נייטיבי (`MainActivity.java` / `OtaPackEngine.java` / הרשאות Android). בכל שאר המקרים משתמשים ב-Shell OTA!
