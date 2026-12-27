/**
 * Courseman (קורסמן) — Cloudflare Worker Backend API v1.0
 * Stack: Cloudflare Workers + D1 (SQLite) + R2 (Zero-Egress Content Packs)
 *
 * Endpoints:
 *   GET  /api/health
 *   POST /api/auth/guest            — Instant anonymous account (upgradeable later)
 *   POST /api/auth/register         — Email/username + PBKDF2 password
 *   POST /api/auth/login            — Returns signed HMAC-SHA256 JWT
 *   GET  /api/catalog               — Multi-course catalog (D1 + live OTA versions)
 *   GET  /api/courses/:id/manifest  — Course OTA manifest from R2 (per-file SHA-256)
 *   GET  /api/content/:course/:file — Streams immutable .json.gz / app files from R2 ($0 egress)
 *   GET  /api/progress/:courseId    — Fetch authenticated user's synced progress
 *   PUT  /api/progress/:courseId    — Save progress + record XP event for leaderboards
 *   GET  /api/leaderboard           — ?courseId=20594|all&period=weekly|monthly|all_time&metric=xp|streak|mastery&limit=50
 */

const enc = new TextEncoder();

const APP_LATEST = {
  versionName: '5.0.0',
  versionCode: 11,
  shellVersion: '5.0.0',
  shellBuild: 11,
  minSupportedCode: 1,
  releaseNotesHe: 'גרסה v5.0.0 חתומה (77/77 QA): 11 קורסי או״פ מתוקנים ומאומתים (22/22 קליפי קול תוקנו, 790 בלוקי קוד נעטפו, 20475 bidiRe, 20551 v3.1.0, SVGs & LaTeX) + 55 נושאי ידע כללי (v4.2.0)',
  downloadUrl: 'https://github.com/7267134-boop/OpenU-Quest/releases/download/v5.0.0/Courseman_v5_0_0_Lean_DualMode_Debug.apk',
  repoUrl: 'https://github.com/7267134-boop/OpenU-Quest/releases/tag/v5.0.0',
};

function corsHeaders(origin = '*') {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
}

function jsonResponse(data, status = 200, origin = '*', cacheControl = null) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders(origin) };
  if (cacheControl) headers['Cache-Control'] = cacheControl;
  return new Response(JSON.stringify(data), { status, headers });
}

function b64url(bytes) {
  let str = '';
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) str += String.fromCharCode(arr[i]);
  return btoa(str).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64url(str) {
  const pad = '='.repeat((4 - (str.length % 4)) % 4);
  const raw = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
  const out = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i);
  return out;
}

async function hashPassword(password, saltHex) {
  const salt = saltHex || b64url(crypto.getRandomValues(new Uint8Array(16)));
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: enc.encode(salt), iterations: 100000, hash: 'SHA-256' },
    key,
    256
  );
  return `${salt}:${b64url(bits)}`;
}

async function verifyPassword(password, stored) {
  const [salt, expected] = String(stored || '').split(':');
  if (!salt || !expected) return false;
  const actual = await hashPassword(password, salt);
  return actual === stored;
}

async function signJwt(payload, secret) {
  const header = b64url(enc.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const body = b64url(enc.encode(JSON.stringify(payload)));
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(`${header}.${body}`));
  return `${header}.${body}.${b64url(sig)}`;
}

async function verifyJwt(token, secret) {
  try {
    const parts = String(token || '').split('.');
    if (parts.length !== 3) return null;
    const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
    const ok = await crypto.subtle.verify('HMAC', key, fromB64url(parts[2]), enc.encode(`${parts[0]}.${parts[1]}`));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(fromB64url(parts[1])));
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch (_) {
    return null;
  }
}

async function getAuthUser(request, env) {
  const auth = request.headers.get('Authorization') || '';
  if (!auth.startsWith('Bearer ')) return null;
  const secret = env.JWT_SECRET || 'dev-insecure-secret-change-in-prod';
  return verifyJwt(auth.slice(7).trim(), secret);
}

export default {
  async fetch(request, env) {
    const origin = env.CORS_ORIGIN || '*';
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }

    const url = new URL(request.url);
    const path = url.pathname;
    const now = Math.floor(Date.now() / 1000);
    const secret = env.JWT_SECRET || 'dev-insecure-secret-change-in-prod';

    try {
      // 1. Health Check & Lightweight App Version Check (0 D1/R2 reads)
      if (path === '/api/health') {
        return jsonResponse({ ok: true, service: 'courseman-api', appLatest: APP_LATEST, timestamp: now }, 200, origin);
      }
      if (path === '/api/version' && request.method === 'GET') {
        return jsonResponse({ ok: true, appLatest: APP_LATEST, timestamp: now }, 200, origin, 'public, max-age=300');
      }

      // 1b. Google Play Mandatory Privacy Policy Page (GET /privacy)
      if (path === '/privacy' && request.method === 'GET') {
        const html = `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>מדיניות פרטיות — קורסמן (Courseman)</title><style>body{font-family:system-ui,Arial,sans-serif;max-width:740px;margin:28px auto;padding:0 18px;line-height:1.7;color:#0f172a;background:#f8fafc}h1,h2{color:#1e3a8a}.card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:22px}</style></head><body><div class="card"><h1>מדיניות פרטיות — קורסמן (Courseman)</h1><p>עדכון אחרון: דצמבר 2026 | מזהה אפליקציה: <code>app.courseman.learn</code></p><h2>1. איזה מידע נאסף</h2><ul><li><strong>חשבון אופציונלי:</strong> שם תצוגה, שם משתמש וסיסמה מוצפנת (PBKDF2-SHA256) או מזהה אורח אקראי.</li><li><strong>התקדמות למידה:</strong> נקודות XP, רצף ימים, שלבים שהושלמו ומצב תרגול — נשמרים לסנכרון בין מכשירים ולטבלת המובילים.</li><li><strong>ללא איסוף פולשני:</strong> האפליקציה אינה אוספת מיקום, אנשי קשר, תמונות, מיקרופון או מזהי פרסום.</li></ul><h2>2. אחסון ואבטחה</h2><p>הנתונים מאוחסנים ב-Cloudflare D1 (אזור מערב אירופה) ומועברים בהצפנת HTTPS/TLS בלבד. חומרי הקורסים נשמרים מקומית במכשיר לעבודה באופליין.</p><h2>3. מחיקת חשבון ונתונים</h2><p>ניתן למחוק את החשבון וכל נתוני ההתקדמות לצמיתות בכל עת מתוך האפליקציה (לחיצה על כפתור הפרופיל → <strong>מחק חשבון</strong>), או דרך דף <a href="/delete-account">מחיקת החשבון באתר</a>.</p><hr><div dir="ltr"><h2>Privacy Policy (English Summary)</h2><p>Courseman (<code>app.courseman.learn</code>) stores only optional account credentials (hashed via PBKDF2-SHA256) and learning progress (XP, streak, completed lessons) to power cloud sync and leaderboards. No ads, location, contacts, or tracking SDKs are used. Users may permanently delete their account and all data in-app (Profile → Delete Account) or at <a href="/delete-account">/delete-account</a>.</p></div></div></body></html>`;
        return new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }

      // 1c. Google Play Mandatory Web Account Deletion Page (GET /delete-account)
      if (path === '/delete-account' && request.method === 'GET') {
        const html = `<!DOCTYPE html><html lang="he" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>מחיקת חשבון — קורסמן</title><style>body{font-family:system-ui,Arial,sans-serif;max-width:520px;margin:28px auto;padding:0 18px;line-height:1.65;color:#0f172a;background:#f8fafc}.card{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:22px}input,button{width:100%;padding:11px;margin-top:10px;border-radius:10px;font-size:15px;box-sizing:border-box}input{border:1px solid #cbd5e1}button{background:#dc2626;color:#fff;border:none;font-weight:800;cursor:pointer}</style></head><body><div class="card"><h1>מחיקת חשבון ונתונים — קורסמן</h1><p>פעולה זו מוחקת לצמיתות את פרטי החשבון, היסטוריית ההתקדמות וניקוד ה-XP ממסד הנתונים.</p><input id="u" placeholder="שם משתמש" dir="ltr"><input id="p" type="password" placeholder="סיסמה" dir="ltr"><button id="btn">מחק חשבון לצמיתות</button><p id="msg"></p></div><script>document.getElementById('btn').onclick=async()=>{const msg=document.getElementById('msg');msg.textContent='מאמת ומוחק...';try{const l=await fetch('/api/auth/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username:u.value.trim(),password:p.value})});const ld=await l.json();if(!l.ok){msg.textContent='שגיאה: '+(ld.error||'פרטים שגויים');return;}const d=await fetch('/api/auth/me',{method:'DELETE',headers:{'Authorization':'Bearer '+ld.token}});const dd=await d.json();msg.textContent=d.ok?'✅ החשבון וכל הנתונים נמחקו לצמיתות.':'שגיאה: '+(dd.error||d.status);}catch(e){msg.textContent='שגיאת רשת: '+e.message;}};</script></body></html>`;
        return new Response(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }

      // 1d. Authenticated Account & Data Deletion (DELETE /api/auth/me)
      if (path === '/api/auth/me' && request.method === 'DELETE') {
        const auth = await getAuthUser(request, env);
        if (!auth) return jsonResponse({ error: 'נדרשת התחברות' }, 401, origin);
        await env.DB.prepare(`DELETE FROM xp_events WHERE user_id = ?`).bind(auth.sub).run();
        await env.DB.prepare(`DELETE FROM user_course_progress WHERE user_id = ?`).bind(auth.sub).run();
        await env.DB.prepare(`DELETE FROM users WHERE id = ?`).bind(auth.sub).run();
        return jsonResponse({ ok: true, deleted: true }, 200, origin);
      }

      // 2. Auth: Guest Instant Account
      if (path === '/api/auth/guest' && request.method === 'POST') {
        const body = await request.json().catch(() => ({}));
        const id = crypto.randomUUID();
        const shortCode = id.slice(0, 6).toUpperCase();
        const displayName = String(body.displayName || `סטודנט ${shortCode}`).slice(0, 32);
        const avatarId = ['avital', 'yair', 'maayan', 'yossi', 'dino'].includes(body.avatarId) ? body.avatarId : 'avital';
        const username = `guest_${id.slice(0, 10)}`;

        await env.DB.prepare(
          `INSERT INTO users (id, username, display_name, avatar_id, is_guest, created_at, last_seen_at)
           VALUES (?, ?, ?, ?, 1, ?, ?)`
        ).bind(id, username, displayName, avatarId, now, now).run();

        const token = await signJwt({ sub: id, username, displayName, avatarId, isGuest: true, exp: now + 86400 * 90 }, secret);
        return jsonResponse({ token, user: { id, username, displayName, avatarId, isGuest: true } }, 201, origin);
      }

      // 3. Auth: Register (Hebrew + English + Spaces Safe + Friendly Duplicate Handling)
      if (path === '/api/auth/register' && request.method === 'POST') {
        const body = await request.json().catch(() => ({}));
        const rawDisplay = String(body.displayName || '').trim().replace(/\s+/g, ' ');
        const rawUser = String(body.username || rawDisplay || '').trim().toLowerCase().replace(/\s+/g, '_');
        const password = String(body.password || '');
        const displayName = (rawDisplay || rawUser).slice(0, 32);
        const username = rawUser.slice(0, 48);
        const email = body.email ? String(body.email).trim().toLowerCase() : null;
        const avatarId = ['avital', 'yair', 'maayan', 'yossi', 'dino'].includes(body.avatarId) ? body.avatarId : 'avital';

        if (username.length < 2) {
          return jsonResponse({ error: 'יש להזין שם משתמש (לפחות 2 תווים)' }, 400, origin);
        }
        if (password.length < 6) {
          return jsonResponse({ error: 'הסיסמה חייבת להכיל לפחות 6 תווים' }, 400, origin);
        }
        const existing = await env.DB.prepare(`SELECT id FROM users WHERE username = ?`).bind(username).first();
        if (existing) {
          return jsonResponse({ error: 'שם המשתמש כבר קיים במערכת — נסו להתחבר או בחרו שם אחר' }, 409, origin);
        }
        const id = crypto.randomUUID();
        const pwHash = await hashPassword(password);
        await env.DB.prepare(
          `INSERT INTO users (id, username, display_name, email, password_hash, avatar_id, is_guest, created_at, last_seen_at)
           VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)`
        ).bind(id, username, displayName, email, pwHash, avatarId, now, now).run();

        const token = await signJwt({ sub: id, username, displayName, avatarId, isGuest: false, exp: now + 86400 * 90 }, secret);
        return jsonResponse({ token, user: { id, username, displayName, avatarId, isGuest: false } }, 201, origin);
      }

      // 4. Auth: Login
      if (path === '/api/auth/login' && request.method === 'POST') {
        const body = await request.json();
        const username = String(body.username || '').trim().toLowerCase().replace(/\s+/g, '_');
        const password = String(body.password || '');
        const user = await env.DB.prepare(
          `SELECT id, username, display_name, password_hash, avatar_id FROM users WHERE username = ? OR email = ?`
        ).bind(username, username).first();

        if (!user || !(await verifyPassword(password, user.password_hash))) {
          return jsonResponse({ error: 'שם משתמש או סיסמה שגויים' }, 401, origin);
        }
        await env.DB.prepare(`UPDATE users SET last_seen_at = ? WHERE id = ?`).bind(now, user.id).run();
        const token = await signJwt(
          { sub: user.id, username: user.username, displayName: user.display_name, avatarId: user.avatar_id, isGuest: false, exp: now + 86400 * 90 },
          secret
        );
        return jsonResponse({ token, user: { id: user.id, username: user.username, displayName: user.display_name, avatarId: user.avatar_id, isGuest: false } }, 200, origin);
      }

      // 5. Multi-Course Catalog + App Latest Version + Catalog Hash (1 single request on app launch!)
      if (path === '/api/catalog' && request.method === 'GET') {
        let rows = [];
        try {
          const { results } = await env.DB.prepare(
            `SELECT course_id, title_he, subtitle_he, category_he, icon_emoji, accent_color, latest_version, manifest_key, core_size_bytes, audio_size_bytes, chapter_count, total_nodes, voice_clips, status, sort_order, mode, keywords_json, level_he, created_at, updated_at
             FROM courses WHERE status != 'hidden' ORDER BY sort_order ASC, course_id ASC`
          ).all();
          rows = results || [];
        } catch (_) {
          try {
            const { results } = await env.DB.prepare(
              `SELECT course_id, title_he, subtitle_he, category_he, icon_emoji, accent_color, latest_version, manifest_key, core_size_bytes, audio_size_bytes, chapter_count, total_nodes, voice_clips, status, sort_order, created_at, updated_at
               FROM courses WHERE status != 'hidden' ORDER BY sort_order ASC, course_id ASC`
            ).all();
            rows = results || [];
          } catch (__) {
            const { results } = await env.DB.prepare(
              `SELECT course_id, title_he, subtitle_he, icon_emoji, accent_color, latest_version, manifest_key, core_size_bytes, audio_size_bytes, status, updated_at
               FROM courses ORDER BY sort_order ASC`
            ).all();
            rows = results || [];
          }
        }
        const catalogHash = rows.map((c) => `${c.course_id}@${c.latest_version}:${c.updated_at}`).join('|');
        return jsonResponse({ appLatest: APP_LATEST, catalogHash, courseCount: rows.length, courses: rows }, 200, origin, 'public, max-age=180');
      }

      // 5a. General Knowledge Specialization Tracks (GET /api/tracks & GET /api/tracks/:trackId)
      if (path === '/api/tracks' && request.method === 'GET') {
        const scope = url.searchParams.get('scope');
        const category = url.searchParams.get('category');
        try {
          let sql = `SELECT track_id, title_he, subtitle_he, scope, category_he, accent_color, badge_key, progressive_lock, keywords_json, sort_order FROM tracks WHERE 1=1`;
          const binds = [];
          if (scope && (scope === 'mega' || scope === 'focused')) { sql += ` AND scope = ?`; binds.push(scope); }
          if (category) { sql += ` AND category_he = ?`; binds.push(category); }
          sql += ` ORDER BY sort_order ASC, track_id ASC`;
          const { results: tracks } = await env.DB.prepare(sql).bind(...binds).all();
          const { results: links } = await env.DB.prepare(
            `SELECT track_id, course_id, order_index, tier_he FROM track_topics ORDER BY track_id ASC, order_index ASC`
          ).all();
          const byTrack = {};
          for (const l of (links || [])) {
            if (!byTrack[l.track_id]) byTrack[l.track_id] = [];
            byTrack[l.track_id].push({ course_id: l.course_id, order_index: l.order_index, tier_he: l.tier_he });
          }
          const enriched = (tracks || []).map((t) => ({ ...t, nodes: byTrack[t.track_id] || [] }));
          return jsonResponse({ trackCount: enriched.length, tracks: enriched }, 200, origin, 'public, max-age=180');
        } catch (err) {
          return jsonResponse({ error: 'Tracks table not initialized yet — apply migration 0009_general_knowledge_tracks.sql', detail: String(err) }, 500, origin);
        }
      }

      if (path.startsWith('/api/tracks/') && request.method === 'GET') {
        const trackId = decodeURIComponent(path.slice('/api/tracks/'.length));
        try {
          const track = await env.DB.prepare(
            `SELECT track_id, title_he, subtitle_he, scope, category_he, accent_color, badge_key, progressive_lock, keywords_json, sort_order FROM tracks WHERE track_id = ?`
          ).bind(trackId).first();
          if (!track) return jsonResponse({ error: 'Track not found' }, 404, origin);
          const { results: nodes } = await env.DB.prepare(
            `SELECT tt.course_id, tt.order_index, tt.tier_he, c.title_he, c.subtitle_he, c.category_he, c.icon_emoji, c.accent_color, c.latest_version, c.status, c.mode, c.level_he
             FROM track_topics tt LEFT JOIN courses c ON tt.course_id = c.course_id
             WHERE tt.track_id = ? ORDER BY tt.order_index ASC`
          ).bind(trackId).all();
          return jsonResponse({ ...track, nodes: nodes || [] }, 200, origin, 'public, max-age=180');
        } catch (err) {
          return jsonResponse({ error: String(err) }, 500, origin);
        }
      }

      // 5b. Admin Dynamic Course Registration / OTA Update (POST /api/admin/courses)
      if (path === '/api/admin/courses' && request.method === 'POST') {
        const adminSecret = env.ADMIN_TOKEN || '';
        const authHdr = request.headers.get('Authorization') || '';
        if (!adminSecret || authHdr !== `Bearer ${adminSecret}`) {
          return jsonResponse({ error: 'Unauthorized admin token' }, 401, origin);
        }
        const b = await request.json();
        if (!b.course_id || !b.title_he || !b.latest_version) {
          return jsonResponse({ error: 'Missing required fields: course_id, title_he, latest_version' }, 400, origin);
        }
        const manifestKey = b.manifest_key || `course-${b.course_id}/course-manifest.json`;
        await env.DB.prepare(
          `INSERT INTO courses (course_id, title_he, subtitle_he, category_he, icon_emoji, accent_color, latest_version, manifest_key, core_size_bytes, audio_size_bytes, chapter_count, total_nodes, voice_clips, status, sort_order, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(course_id) DO UPDATE SET
             title_he=excluded.title_he, subtitle_he=excluded.subtitle_he, category_he=excluded.category_he,
             icon_emoji=excluded.icon_emoji, accent_color=excluded.accent_color, latest_version=excluded.latest_version,
             manifest_key=excluded.manifest_key, core_size_bytes=excluded.core_size_bytes, audio_size_bytes=excluded.audio_size_bytes,
             chapter_count=excluded.chapter_count, total_nodes=excluded.total_nodes, voice_clips=excluded.voice_clips,
             status=excluded.status, sort_order=excluded.sort_order, updated_at=excluded.updated_at`
        ).bind(
          String(b.course_id), String(b.title_he), String(b.subtitle_he || ''),
          String(b.category_he || 'מדעי המחשב'), String(b.icon_emoji || '📘'), String(b.accent_color || '#2563EB'),
          String(b.latest_version), manifestKey, Number(b.core_size_bytes || 0), Number(b.audio_size_bytes || 0),
          Number(b.chapter_count || 8), Number(b.total_nodes || 50), Number(b.voice_clips || 0),
          String(b.status || 'available'), Number(b.sort_order || 50), now, now
        ).run();
        try {
          await env.DB.prepare(
            `INSERT INTO course_releases (course_id, version, core_size_bytes, audio_size_bytes, changelog_he, published_at) VALUES (?, ?, ?, ?, ?, ?)`
          ).bind(String(b.course_id), String(b.latest_version), Number(b.core_size_bytes || 0), Number(b.audio_size_bytes || 0), String(b.changelog_he || ''), now).run();
        } catch (_) {}
        return jsonResponse({ ok: true, course_id: String(b.course_id), latest_version: String(b.latest_version) }, 200, origin);
      }

      // 5c. In-App Shell/UI OTA Manifest (from R2 app-shell/shell-manifest.json — $0 egress, 0 R2.list)
      if (path === '/api/shell/manifest' && request.method === 'GET') {
        const obj = await env.CONTENT_BUCKET.get('app-shell/shell-manifest.json');
        if (!obj) return jsonResponse({ error: 'App shell manifest not found in R2' }, 404, origin);
        return new Response(obj.body, {
          status: 200,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=180',
            ...corsHeaders(origin),
          },
        });
      }

      // 5d. In-App Shell/UI OTA File Streaming (HTML/CSS/JS/Icons from R2 app-shell/*)
      const shellFileMatch = path.match(/^\/api\/shell\/file\/(.+)$/);
      if (shellFileMatch && request.method === 'GET') {
        const rel = decodeURIComponent(shellFileMatch[1]).replace(/\.\./g, '').replace(/^\/+/, '');
        if (!rel) return jsonResponse({ error: 'Invalid shell file path' }, 400, origin);
        const obj = await env.CONTENT_BUCKET.get(`app-shell/${rel}`);
        if (!obj) return jsonResponse({ error: 'Shell asset not found' }, 404, origin);
        let ctype = 'application/octet-stream';
        if (rel.endsWith('.html')) ctype = 'text/html; charset=utf-8';
        else if (rel.endsWith('.js')) ctype = 'application/javascript; charset=utf-8';
        else if (rel.endsWith('.css')) ctype = 'text/css; charset=utf-8';
        else if (rel.endsWith('.json') || rel.endsWith('.webmanifest')) ctype = 'application/json; charset=utf-8';
        else if (rel.endsWith('.png')) ctype = 'image/png';
        else if (rel.endsWith('.svg')) ctype = 'image/svg+xml';
        return new Response(obj.body, {
          status: 200,
          headers: {
            'Content-Type': ctype,
            'Cache-Control': 'public, max-age=300',
            ...corsHeaders(origin),
          },
        });
      }

      // 6. Course OTA Manifest (from R2)
      const manifestMatch = path.match(/^\/api\/courses\/([a-zA-Z0-9_-]+)\/manifest$/);
      if (manifestMatch && request.method === 'GET') {
        const courseId = manifestMatch[1];
        const obj = await env.CONTENT_BUCKET.get(`course-${courseId}/course-manifest.json`);
        if (!obj) return jsonResponse({ error: 'Course manifest not found in R2' }, 404, origin);
        return new Response(obj.body, {
          status: 200,
          headers: {
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'public, max-age=300',
            ...corsHeaders(origin),
          },
        });
      }

      // 7. Zero-Egress R2 Content Pack Streaming (OTA Bundles & Audio Shards)
      const contentMatch = path.match(/^\/api\/content\/([a-zA-Z0-9_-]+)\/(.+)$/);
      if (contentMatch && request.method === 'GET') {
        const courseId = contentMatch[1];
        const filePath = contentMatch[2].replace(/\.\./g, '');
        const key = `course-${courseId}/${filePath}`;
        const obj = await env.CONTENT_BUCKET.get(key);
        if (!obj) return jsonResponse({ error: 'Asset not found' }, 404, origin);

        const headers = new Headers(corsHeaders(origin));
        const hasVersionParam = url.searchParams.has('v') || url.searchParams.has('sha');
        headers.set('Cache-Control', hasVersionParam ? 'public, max-age=31536000, immutable' : 'public, max-age=300');
        headers.set('ETag', obj.httpEtag);
        if (filePath.endsWith('.json.gz')) headers.set('Content-Type', 'application/gzip');
        else if (filePath.endsWith('.js')) headers.set('Content-Type', 'application/javascript; charset=utf-8');
        else if (filePath.endsWith('.css')) headers.set('Content-Type', 'text/css; charset=utf-8');
        else if (filePath.endsWith('.html')) headers.set('Content-Type', 'text/html; charset=utf-8');
        else if (filePath.endsWith('.json')) headers.set('Content-Type', 'application/json; charset=utf-8');
        else if (filePath.endsWith('.webmanifest')) headers.set('Content-Type', 'application/manifest+json; charset=utf-8');
        else if (filePath.endsWith('.png')) headers.set('Content-Type', 'image/png');
        else headers.set('Content-Type', 'application/octet-stream');

        return new Response(obj.body, { status: 200, headers });
      }

      // 8. Progress Sync (GET / PUT)
      const progMatch = path.match(/^\/api\/progress\/([a-zA-Z0-9_-]+)$/);
      if (progMatch) {
        const auth = await getAuthUser(request, env);
        if (!auth) return jsonResponse({ error: 'נדרשת התחברות' }, 401, origin);
        const courseId = progMatch[1];

        if (request.method === 'GET') {
          const row = await env.DB.prepare(
            `SELECT xp, streak_days, nodes_completed, total_nodes, accuracy_pct, installed_pack_version, state_json, updated_at
             FROM user_course_progress WHERE user_id = ? AND course_id = ?`
          ).bind(auth.sub, courseId).first();
          return jsonResponse({ progress: row || null }, 200, origin);
        }

        if (request.method === 'PUT') {
          const body = await request.json();
          const xp = Math.max(0, Math.min(500000, Math.round(Number(body.xp || 0))));
          const deltaXp = Math.max(0, Math.min(5000, Math.round(Number(body.deltaXp || 0))));
          const streakDays = Math.max(0, Math.min(3650, Math.round(Number(body.streakDays || 0))));
          const nodesCompleted = Math.max(0, Math.min(500, Math.round(Number(body.nodesCompleted || 0))));
          const totalNodes = Math.max(1, Math.min(500, Math.round(Number(body.totalNodes || 91))));
          const accuracyPct = Math.max(0, Math.min(100, Number(body.accuracyPct || 0)));
          const packVer = String(body.installedPackVersion || '').slice(0, 32);
          const rawStateJson = typeof body.stateJson === 'string' ? body.stateJson : JSON.stringify(body.state || {});
          const stateJson = rawStateJson.length <= 131072 ? rawStateJson : '{}'; // 128 KB D1 Free-Tier safety cap

          await env.DB.prepare(
            `INSERT INTO user_course_progress (user_id, course_id, xp, streak_days, nodes_completed, total_nodes, accuracy_pct, installed_pack_version, state_json, updated_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(user_id, course_id) DO UPDATE SET
               xp = MAX(user_course_progress.xp, excluded.xp),
               streak_days = excluded.streak_days,
               nodes_completed = MAX(user_course_progress.nodes_completed, excluded.nodes_completed),
               total_nodes = excluded.total_nodes,
               accuracy_pct = excluded.accuracy_pct,
               installed_pack_version = excluded.installed_pack_version,
               state_json = excluded.state_json,
               updated_at = excluded.updated_at`
          ).bind(auth.sub, courseId, xp, streakDays, nodesCompleted, totalNodes, accuracyPct, packVer, stateJson, now).run();

          if (deltaXp > 0) {
            await env.DB.prepare(
              `INSERT INTO xp_events (user_id, course_id, delta_xp, event_type, node_id, created_at)
               VALUES (?, ?, ?, ?, ?, ?)`
            ).bind(auth.sub, courseId, deltaXp, String(body.eventType || 'lesson').slice(0, 24), String(body.nodeId || '').slice(0, 24), now).run();
          }
          await env.DB.prepare(`UPDATE users SET last_seen_at = ? WHERE id = ?`).bind(now, auth.sub).run();
          return jsonResponse({ ok: true, updatedAt: now }, 200, origin);
        }
      }

      // 9. Multi-Scope, Multi-Period, Multi-Rule Leaderboard
      if (path === '/api/leaderboard' && request.method === 'GET') {
        const courseId = url.searchParams.get('courseId') || '20594'; // 'all' or specific courseId
        const period = url.searchParams.get('period') || 'weekly';    // 'weekly' | 'monthly' | 'all_time'
        const metric = url.searchParams.get('metric') || 'xp';        // 'xp' | 'streak' | 'mastery'
        const limit = Math.max(5, Math.min(100, parseInt(url.searchParams.get('limit') || '50', 10)));

        let rows = [];
        if (metric === 'xp' && (period === 'weekly' || period === 'monthly')) {
          const since = now - (period === 'weekly' ? 7 * 86400 : 30 * 86400);
          if (courseId === 'all') {
            const q = await env.DB.prepare(
              `SELECT u.id AS user_id, u.display_name, u.avatar_id,
                      SUM(e.delta_xp) AS score,
                      COALESCE(MAX(p.streak_days), 0) AS streak_days,
                      COALESCE(ROUND(AVG(p.accuracy_pct), 1), 0) AS accuracy_pct
               FROM xp_events e
               JOIN users u ON u.id = e.user_id
               LEFT JOIN user_course_progress p ON p.user_id = u.id AND p.course_id = e.course_id
               WHERE e.created_at >= ?
               GROUP BY u.id
               ORDER BY score DESC
               LIMIT ?`
            ).bind(since, limit).all();
            rows = q.results || [];
          } else {
            const q = await env.DB.prepare(
              `SELECT u.id AS user_id, u.display_name, u.avatar_id,
                      SUM(e.delta_xp) AS score,
                      COALESCE(p.streak_days, 0) AS streak_days,
                      COALESCE(ROUND(p.accuracy_pct, 1), 0) AS accuracy_pct
               FROM xp_events e
               JOIN users u ON u.id = e.user_id
               LEFT JOIN user_course_progress p ON p.user_id = u.id AND p.course_id = e.course_id
               WHERE e.course_id = ? AND e.created_at >= ?
               GROUP BY u.id
               ORDER BY score DESC
               LIMIT ?`
            ).bind(courseId, since, limit).all();
            rows = q.results || [];
          }
        } else {
          // All-time XP, Streak, or Mastery (Course-specific or Global across all courses)
          if (courseId === 'all') {
            const orderCol = metric === 'streak' ? 'MAX(p.streak_days)' : (metric === 'mastery' ? 'ROUND(AVG(p.accuracy_pct), 1)' : 'SUM(p.xp)');
            const q = await env.DB.prepare(
              `SELECT u.id AS user_id, u.display_name, u.avatar_id,
                      ${orderCol} AS score,
                      SUM(p.xp) AS total_xp,
                      MAX(p.streak_days) AS streak_days,
                      ROUND(AVG(p.accuracy_pct), 1) AS accuracy_pct
               FROM user_course_progress p
               JOIN users u ON u.id = p.user_id
               GROUP BY u.id
               ORDER BY score DESC
               LIMIT ?`
            ).bind(limit).all();
            rows = q.results || [];
          } else {
            const orderCol = metric === 'streak' ? 'p.streak_days' : (metric === 'mastery' ? 'p.accuracy_pct' : 'p.xp');
            const q = await env.DB.prepare(
              `SELECT u.id AS user_id, u.display_name, u.avatar_id,
                      ${orderCol} AS score,
                      p.xp AS total_xp,
                      p.streak_days,
                      ROUND(p.accuracy_pct, 1) AS accuracy_pct,
                      p.nodes_completed
               FROM user_course_progress p
               JOIN users u ON u.id = p.user_id
               WHERE p.course_id = ?
               ORDER BY ${orderCol} DESC, p.xp DESC
               LIMIT ?`
            ).bind(courseId, limit).all();
            rows = q.results || [];
          }
        }

        const ranked = rows.map((r, i) => ({ rank: i + 1, ...r }));
        return jsonResponse({ courseId, period, metric, entries: ranked }, 200, origin, 'public, max-age=60');
      }

      return jsonResponse({ error: 'Not Found' }, 404, origin);
    } catch (err) {
      return jsonResponse({ error: String(err && err.message ? err.message : err) }, 500, origin);
    }
  },
};
