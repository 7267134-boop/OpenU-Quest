# מדריך הקשחת Supabase Free Tier, הגדרת Google OAuth / SMTP ו-Ghost Replay Duels (גל 10 — סוכן 06\)

## 1\. עקיפת מגבלת 2 המיילים לשעה ב-Supabase Auth Free Tier

ב-Supabase Free Tier מערכת המיילים המובנית מוגבלת ל-**2 מיילים בשעה בלבד** — מה שעלול לתקוע הרשמת סטודנטים בקורס 20594\. הפתרון הרשמי בגל 10 הוא **Google OAuth כשיטת הכניסה הראשית** \+ חיבור **Custom SMTP** חינמי כגיבוי.

### א. הפעלת Google OAuth (Web Cloudflare Pages \+ Android Capacitor 6\)

1. ב-**Google Cloud Console → APIs & Services → Credentials**, צרו **OAuth 2.0 Client ID (Web Application)**:  
   - **Authorized JavaScript Origins**:  
     - `https://openu-quest.pages.dev` (או הדומיין המותאם שלכם ב-Cloudflare Pages)  
     - `http://localhost:5173` (לפיתוח מקומי)  
   - **Authorized Redirect URIs**:  
     - `https://<YOUR-PROJECT-REF>.supabase.co/auth/v1/callback`  
2. ב-**Supabase Dashboard → Authentication → Providers → Google**:  
   - הפעילו `Enable Sign in with Google`, הדביקו `Client ID` ו-`Client Secret`.  
3. ב-**Supabase Dashboard → Authentication → URL Configuration**:  
   - **Site URL**: `https://openu-quest.pages.dev`  
   - **Redirect URLs** (הוסיפו את שניהם לתמיכה מלאה באנדרואיד):  
     - `https://openu-quest.pages.dev/**`  
     - `il.ac.openu.quest://auth/callback`  
4. באפליקציית הלקוח (PKCE Flow — בטוח לחלוטין ללא Client Secret בלקוח):

```js
await supabase.auth.signInWithOAuth({
  provider: 'google',
  options: {
    redirectTo: window.Capacitor?.isNativePlatform()
      ? 'il.ac.openu.quest://auth/callback'
      : window.location.origin
  }
});
```

### ב. חיבור Custom SMTP חיצוני (גיבוי ל-Magic Link / איפוס סיסמה)

1. פתחו חשבון חינמי ב-**Resend** (3,000 מיילים בחודש חינם) או **Brevo** (300 מיילים ביום חינם).  
2. ב-**Supabase Dashboard → Project Settings → Authentication → SMTP Settings**:  
   - **Host**: `smtp.resend.com` (פורט `465`, SSL/TLS)  
   - **Username**: `resend` \| **Password**: מפתח API של Resend  
   - **Sender Email**: `noreply@your-domain.org`  
   - כך מוסרת לחלוטין מגבלת 2 המיילים לשעה\!

---

## 2\. תקציב משאבים ב-Supabase Free Tier (0.00\$ לחודש)

| משאב Free Tier | מכסה חינמית | איך גל 10 נשאר תמיד מתחת למכסה |
| :---- | :---- | :---- |
| **PostgreSQL Storage** | `500 MB` | שמירת טקסט/JSONB קומפקטי בלבד (כל התמונות והאודיו ב-Cloudflare Pages/R2); ניקוי אוטומטי של `daily_keepalive_pings` מעבר ל-90 שורות |
| **Active Users (MAU)** | `50,000` | מספיק לעשרות סמסטרים של קורס 20594 ושאר 8 הקורסים |
| **Realtime Connections** | `200` במקביל | **0 חיבורי Realtime\!** שימוש ב-**Ghost Replay Duels** אסינכרוניים דרך HTTPS RPC (`submit_ghost_replay`, `get_ghost_matchmaking`) |
| **7-Day Inactivity Pause** | השעיה אחרי 7 ימים | Workflow `supabase_keepalive_backup.yml` רץ פעמיים בשבוע (שני וחמישי) ומבצע `health_check()` \+ `pg_dump` שבועי |

---

## 3\. שכבות ה-Anti-Cheat המופעלות ב-`supabase_v10_hardened_schema.sql`

1. **איסור כתיבת XP ישירה (`trg_guard_profile_xp`)**: כל ניסיון של לקוח לשנות `total_xp`, `weekly_xp` או `league_tier` ישירות ב-REST נחסם ב-Trigger של PostgreSQL.  
2. **אידמפוטנטיות אטומית (`processed_sync_batches`)**: כל אצוות סנכרון מקבלת `batch_id` (UUIDv4). שליחה חוזרת של אותו `batch_id` (עקב ניתוק רשת או ניסיון Replay Attack) מחזירה `already_processed: true` ו-**0 XP נוספים**.  
3. **תקרות שרת (`MAX_XP_PER_EVENT = 150`, `MAX_XP_PER_HOUR = 1200`)**: חלון נע של 60 דקות סוכם את כלל ה-XP שניתן לשחקן ומונע הזרקת XP (`+99,999`). כל חריגה נרשמת אוטומטית בטבלת `anti_cheat_audit_log`.