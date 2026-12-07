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

function corsHeaders(origin = '*') {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
  };
}

function jsonResponse(data, status = 200, origin = '*') {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...corsHeaders(origin) },
  });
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
      // 1. Health Check
      if (path === '/api/health') {
        return jsonResponse({ ok: true, service: 'courseman-api', timestamp: now }, 200, origin);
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

      // 5. Multi-Course Catalog
      if (path === '/api/catalog' && request.method === 'GET') {
        const { results } = await env.DB.prepare(
          `SELECT course_id, title_he, subtitle_he, icon_emoji, accent_color, latest_version, manifest_key, core_size_bytes, audio_size_bytes, status, updated_at
           FROM courses ORDER BY sort_order ASC`
        ).all();
        return jsonResponse({ courses: results || [] }, 200, origin);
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
        headers.set('Cache-Control', 'public, max-age=31536000, immutable');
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
          const stateJson = typeof body.stateJson === 'string' ? body.stateJson : JSON.stringify(body.state || {});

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
        return jsonResponse({ courseId, period, metric, entries: ranked }, 200, origin);
      }

      return jsonResponse({ error: 'Not Found' }, 404, origin);
    } catch (err) {
      return jsonResponse({ error: String(err && err.message ? err.message : err) }, 500, origin);
    }
  },
};
