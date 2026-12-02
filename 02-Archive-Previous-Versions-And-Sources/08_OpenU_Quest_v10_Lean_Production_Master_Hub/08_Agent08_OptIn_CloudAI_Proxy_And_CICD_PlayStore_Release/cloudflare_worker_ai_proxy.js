/**
 * cloudflare_worker_ai_proxy.js
 * =============================
 * Agent 08 (Wave 10 — OpenU Quest v10 Lean Production)
 * Thin, Opt-In Cloud AI Proxy on Cloudflare Workers (Zero Local Models, Zero Client API Keys).
 *
 * Compliance:
 * - Dec 1, 2026 Gemini API Ready: Uses Interactions API + `gemini-decision-1` (0 output tokens)
 *   and `gemini-3.8-live` (3-min Oral Exam Pilot with Prof. Yossi). ZERO legacy 2.5 model calls.
 * - Privacy & OWASP: Strict CORS allowlist, Israeli & global PII scrubbing before upstream calls,
 *   per-user rate limiting, daily project spend cap + BYOK (`X-OpenU-BYOK-Key`) support,
 *   zero eval / new Function, zero logging of user keys or raw PII.
 * - Terminology: Strictly uses "תהליכונים" for Threads in all Hebrew prompts & feedback.
 */

const INTERACTIONS_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/interactions';
const LIVE_SESSION_API_BASE = 'https://generativelanguage.googleapis.com/v1beta/live:createSession';

const MODELS = Object.freeze({
  DECISION_GRADER: 'gemini-decision-1',
  ORAL_EXAM_LIVE: 'gemini-3.8-live',
  ORAL_EXAM_FALLBACK: 'gemini-3.8-flash',
});

const DEFAULT_ALLOWED_ORIGINS = Object.freeze([
  'https://openu-quest.pages.dev',
  'https://localhost',
  'capacitor://localhost',
  'http://localhost:5173',
  'http://localhost:4173',
]);

const DECISION_LABELS = Object.freeze([
  'FULL_CREDIT',
  'PARTIAL_CREDIT',
  'MISSING_CORE',
  'MISCONCEPTION',
]);

const FEEDBACK_TEMPLATES_HE = Object.freeze({
  FULL_CREDIT: {
    scorePct: 100,
    badgeHe: 'תשובה מלאה ומדויקת',
    summaryHe: 'ניסחת את עיקרי המנגנון בצורה מדויקת, עקבית וברמת בחינה מלאה של קורס 20594.',
    nextStepHe: 'אפשר להמשיך לשאלה הבאה או לנסות את גרסת האתגר הפרמטרית.',
  },
  PARTIAL_CREDIT: {
    scorePct: 68,
    badgeHe: 'תשובה חלקית — כיוון נכון',
    summaryHe: 'הרעיון המרכזי נכון, אך חסרים אחד או יותר מתנאי המפתח, הנוסחאות או מקרי הקצה שנדרשים לניקוד מלא.',
    nextStepHe: 'השלם את נקודות המחוון החסרות ונסה שוב כדי להגיע ל-100%.',
  },
  MISSING_CORE: {
    scorePct: 35,
    badgeHe: 'חסר מנגנון הליבה',
    summaryHe: 'התשובה כללית מדי ואינה מפרטת את המנגנון הקונקרטי בקרנל או את ההצדקה הפורמלית הנדרשת בשאלה.',
    nextStepHe: 'חזור לרגע לזרם השיחה של אביטל ויאיר בנושא זה ונסח מחדש בשני משפטים מדויקים.',
  },
  MISCONCEPTION: {
    scorePct: 15,
    badgeHe: 'זוהתה תפיסה שגויה קלאסית',
    summaryHe: 'נראה שיש בלבול בין שני מנגנונים קרובים בקורס (מלכודת בחינה נפוצה). כדאי לחדד את ההבחנה לפני שממשיכים.',
    nextStepHe: 'עבור על נקודות המחוון למטה כדי לזהות בדיוק איפה המלכודת.',
  },
});

// Isolate-level fallback rate-limit map when KV is not yet bound in local dev/preview
const memoryQuotaStore = new Map();

/**
 * Strips personally identifiable information (PII) before any text leaves the Worker.
 * Covers emails, Israeli 9-digit IDs, Israeli/international phone numbers, tokens, and credit cards.
 */
export function scrubPii(rawText) {
  if (typeof rawText !== 'string' || !rawText) return '';
  let text = rawText;

  // 1. Emails
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[REDACTED_EMAIL]');
  // 2. Bearer / API keys / JWT-like secrets
  text = text.replace(/\bAIza[0-9A-Za-z\-_]{25,}\b/g, '[REDACTED_KEY]');
  text = text.replace(/\beyJ[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\.[A-Za-z0-9\-_]+\b/g, '[REDACTED_TOKEN]');
  // 3. Israeli mobile / landline phone numbers (+972 or 05x / 02-09)
  text = text.replace(/(?:\+972|972|0)(?:[-\s]?(?:5\d|[23489]))(?:[-\s]?\d){7}\b/g, '[REDACTED_PHONE]');
  // 4. Explicit Israeli ID labels or standalone 9-digit IDs
  text = text.replace(/(?:ת\.?ז\.?|תעודת\s*זהות|ID\s*#?)\s*[:\-]?\s*\d{8,9}/gi, '[REDACTED_ID]');
  text = text.replace(/\b\d{9}\b/g, '[REDACTED_ID]');
  // 5. Credit card / 13-19 digit sequences
  text = text.replace(/\b(?:\d[ -]*?){13,19}\b/g, '[REDACTED_NUMBER]');
  // 6. Enforce standard Hebrew terminology
  text = text.replace(/חוטי\s+ליבה/g, 'תהליכונים');

  return text.trim();
}

export function getAllowedOrigins(env) {
  const extra = (env && env.ALLOWED_ORIGINS)
    ? String(env.ALLOWED_ORIGINS).split(',').map((s) => s.trim()).filter(Boolean)
    : [];
  return Array.from(new Set([...DEFAULT_ALLOWED_ORIGINS, ...extra]));
}

export function validateOrigin(origin, env) {
  if (!origin) return null;
  const allowed = getAllowedOrigins(env);
  if (allowed.includes(origin)) return origin;
  // Allow Cloudflare Pages preview subdomains for this project
  if (/^https:\/\/[a-z0-9-]+\.openu-quest\.pages\.dev$/i.test(origin)) return origin;
  return null;
}

function buildSecurityHeaders(allowedOrigin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Cache-Control': 'no-store, max-age=0',
    'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
    'Vary': 'Origin',
  };
  if (allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
    headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type, X-OpenU-OptIn, X-OpenU-BYOK-Key, X-OpenU-Client-Id';
    headers['Access-Control-Max-Age'] = '600';
  }
  return headers;
}

function jsonResponse(payload, status, allowedOrigin) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: buildSecurityHeaders(allowedOrigin),
  });
}

function getTodayUtcKey() {
  return new Date().toISOString().slice(0, 10);
}

async function hashClientId(rawId) {
  const data = new TextEncoder().encode(String(rawId || 'anonymous'));
  if (typeof crypto !== 'undefined' && crypto.subtle && crypto.subtle.digest) {
    const digest = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(digest)).slice(0, 8).map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 2166136261;
  for (let i = 0; i < data.length; i++) {
    h ^= data[i];
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

async function incrementAndCheckQuota(env, key, limit) {
  const ttlSeconds = 86400;
  if (env && env.OPENU_RATE_LIMIT_KV && typeof env.OPENU_RATE_LIMIT_KV.get === 'function') {
    const prev = Number(await env.OPENU_RATE_LIMIT_KV.get(key)) || 0;
    if (prev >= limit) {
      return { allowed: false, count: prev, limit };
    }
    const next = prev + 1;
    await env.OPENU_RATE_LIMIT_KV.put(key, String(next), { expirationTtl: ttlSeconds });
    return { allowed: true, count: next, limit };
  }
  const prev = memoryQuotaStore.get(key) || 0;
  if (prev >= limit) {
    return { allowed: false, count: prev, limit };
  }
  const next = prev + 1;
  memoryQuotaStore.set(key, next);
  return { allowed: true, count: next, limit };
}

function resolveApiKey(request, env) {
  const byok = (request.headers.get('X-OpenU-BYOK-Key') || '').trim();
  if (byok) {
    if (!/^AIza[0-9A-Za-z\-_]{20,60}$/.test(byok)) {
      return { error: 'מפתח ה-BYOK שסופק אינו בפורמט תקין.', status: 400 };
    }
    return { apiKey: byok, mode: 'byok' };
  }
  const managed = (env && env.GEMINI_API_KEY) ? String(env.GEMINI_API_KEY).trim() : '';
  if (!managed) {
    return { error: 'שירות הענן המנוהל אינו מוגדר כרגע בשרת; ניתן להמשיך במצב אופליין או להזין מפתח BYOK.', status: 503 };
  }
  return { apiKey: managed, mode: 'managed' };
}

/**
 * Builds the zero-output-token Interactions API payload for `gemini-decision-1`.
 */
export function buildDecisionPayload({ questionPrompt, rubricPoints, referenceAnswer, studentAnswer }) {
  const cleanQuestion = scrubPii(questionPrompt).slice(0, 1200);
  const cleanRef = scrubPii(referenceAnswer).slice(0, 1800);
  const cleanStudent = scrubPii(studentAnswer).slice(0, 2200);
  const cleanRubric = (Array.isArray(rubricPoints) ? rubricPoints : [])
    .slice(0, 8)
    .map((p) => scrubPii(String(p)).slice(0, 220));

  const rubricBlock = cleanRubric.map((pt, i) => `${i + 1}. ${pt}`).join('\n');
  const classificationInput = [
    'Evaluate an Open University of Israel Operating Systems (20594) open exam answer.',
    'Classify strictly into one label: FULL_CREDIT, PARTIAL_CREDIT, MISSING_CORE, MISCONCEPTION.',
    `Question:\n${cleanQuestion}`,
    `Rubric Points:\n${rubricBlock || '(General conceptual completeness)'}`,
    `Reference Solution:\n${cleanRef}`,
    `Student Answer (PII-scrubbed):\n${cleanStudent}`,
  ].join('\n\n');

  return {
    model: MODELS.DECISION_GRADER,
    input: classificationInput,
    decision_config: {
      labels: DECISION_LABELS,
      max_output_tokens: 0,
      return_probabilities: true,
    },
  };
}

/**
 * Deterministic rubric keyword matcher combined with `gemini-decision-1` label
 * so the student gets rich Hebrew feedback while consuming 0 LLM output tokens.
 */
export function mapDecisionToHebrewFeedback(decisionLabel, confidence, rubricPoints, studentAnswer) {
  const label = DECISION_LABELS.includes(decisionLabel) ? decisionLabel : 'PARTIAL_CREDIT';
  const base = FEEDBACK_TEMPLATES_HE[label];
  const cleanAns = scrubPii(studentAnswer).toLowerCase();

  const matchedPoints = [];
  const missingPoints = [];
  (Array.isArray(rubricPoints) ? rubricPoints : []).forEach((pt) => {
    const raw = String(pt || '').trim();
    if (!raw) return;
    const tokens = raw
      .toLowerCase()
      .split(/[\s,.;:()\[\]\/\-]+/)
      .filter((tok) => tok.length >= 3);
    const hits = tokens.filter((tok) => cleanAns.includes(tok));
    if (tokens.length > 0 && hits.length >= Math.max(1, Math.ceil(tokens.length * 0.35))) {
      matchedPoints.push(raw);
    } else {
      missingPoints.push(raw);
    }
  });

  return {
    decisionLabel: label,
    confidence: Number((Number(confidence) || 0.85).toFixed(3)),
    scorePct: base.scorePct,
    badgeHe: base.badgeHe,
    summaryHe: base.summaryHe,
    nextStepHe: base.nextStepHe,
    matchedRubricPoints: matchedPoints,
    missingRubricPoints: missingPoints,
    outputTokensUsed: 0,
    model: MODELS.DECISION_GRADER,
  };
}

/**
 * Builds Prof. Yossi's strict 3-minute Hebrew oral exam system prompt for `gemini-3.8-live`.
 */
export function buildOralExamSystemPrompt(chapterNumber, topicTitle) {
  const ch = Number(chapterNumber) || 1;
  const topic = scrubPii(topicTitle || 'מערכות הפעלה 20594').slice(0, 140);
  return [
    'אתה פרופ\' יוסי, בוחן אקדמי מדויק, סבלני וסמכותי בקורס מערכות הפעלה (20594) באוניברסיטה הפתוחה.',
    `אתה מנהל בחינה בעל-פה קצרה של 3 דקות בדיוק (3 שאלות מדורגות) בנושא פרק ${ch}: ${topic}.`,
    'כללי ברזל:',
    '1. דבר בעברית אקדמית בהירה וטבעית. השתמש אך ורק במונח "תהליכונים" עבור Threads (לעולם לא "חוטי ליבה").',
    '2. שאל שאלה אחת בכל פעם (מקסימום 2 משפטים). המתן לתשובת הסטודנט לפני השאלה הבאה.',
    '3. אם הסטודנט מדייק — העלה רמה לשאלת מקרה קצה; אם טועה — תן רמז קצר וחד.',
    '4. בתום השאלה השלישית סכם בציון 0–100 ובנקודת חוזק ונקודה לשיפור.',
  ].join('\n');
}

async function handleGradeOpenAnswer(request, env, allowedOrigin, clientHash) {
  let body;
  try {
    body = await request.json();
  } catch (_e) {
    return jsonResponse({ ok: false, error: 'גוף הבקשה חייב להיות JSON תקין.' }, 400, allowedOrigin);
  }

  const studentAnswer = String(body.studentAnswer || '').trim();
  if (studentAnswer.length < 8) {
    return jsonResponse({ ok: false, error: 'יש להזין תשובה באורך של לפחות 8 תווים לבדיקה.' }, 400, allowedOrigin);
  }
  if (studentAnswer.length > 3500) {
    return jsonResponse({ ok: false, error: 'התשובה ארוכה מדי (מקסימום 3,500 תווים).' }, 413, allowedOrigin);
  }

  const keyRes = resolveApiKey(request, env);
  if (keyRes.error) {
    return jsonResponse({ ok: false, error: keyRes.error, offlineFallbackRecommended: true }, keyRes.status, allowedOrigin);
  }

  const today = getTodayUtcKey();
  const userDailyLimit = Number(env && env.MAX_OPEN_GRADES_PER_DAY) || 60;
  const userQuota = await incrementAndCheckQuota(env, `grade:${today}:${clientHash}`, userDailyLimit);
  if (!userQuota.allowed) {
    return jsonResponse({
      ok: false,
      error: 'הגעת למכסת בדיקות התשובות הפתוחות היומית. ניתן להמשיך לתרגל אופליין או להזין מפתח BYOK.',
      quota: userQuota,
    }, 429, allowedOrigin);
  }

  if (keyRes.mode === 'managed') {
    const projectCap = Number(env && env.MAX_PROJECT_GRADES_PER_DAY) || 40000;
    const globalQuota = await incrementAndCheckQuota(env, `global_grade:${today}`, projectCap);
    if (!globalQuota.allowed) {
      return jsonResponse({
        ok: false,
        error: 'תקרת הבקשות היומית של השרת הושגה היום. ניתן להמשיך במצב אופליין או עם מפתח BYOK.',
      }, 429, allowedOrigin);
    }
  }

  const payload = buildDecisionPayload({
    questionPrompt: body.questionPrompt || '',
    rubricPoints: body.rubricPoints || [],
    referenceAnswer: body.referenceAnswer || '',
    studentAnswer,
  });

  try {
    const upstream = await fetch(INTERACTIONS_API_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': keyRes.apiKey,
      },
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      return jsonResponse({
        ok: false,
        error: 'שירות הבדיקה בענן החזיר שגיאה זמנית. נסה שוב בעוד מספר שניות.',
        upstreamStatus: upstream.status,
      }, 502, allowedOrigin);
    }

    const data = await upstream.json();
    const label = data?.decision?.label || data?.outputs?.[0]?.label || 'PARTIAL_CREDIT';
    const confidence = data?.decision?.confidence ?? data?.outputs?.[0]?.confidence ?? 0.85;
    const feedback = mapDecisionToHebrewFeedback(label, confidence, body.rubricPoints || [], studentAnswer);

    return jsonResponse({
      ok: true,
      mode: keyRes.mode,
      piiScrubbed: true,
      quotaRemaining: Math.max(0, userQuota.limit - userQuota.count),
      result: feedback,
    }, 200, allowedOrigin);
  } catch (_err) {
    return jsonResponse({
      ok: false,
      error: 'לא ניתן להתחבר כרגע לשירות הענן; האפליקציה ממשיכה לעבוד אופליין.',
      offlineFallbackRecommended: true,
    }, 503, allowedOrigin);
  }
}

async function handleOralExamSession(request, env, allowedOrigin, clientHash) {
  let body = {};
  try {
    body = await request.json();
  } catch (_e) {
    body = {};
  }

  const keyRes = resolveApiKey(request, env);
  if (keyRes.error) {
    return jsonResponse({ ok: false, error: keyRes.error, offlineFallbackRecommended: true }, keyRes.status, allowedOrigin);
  }

  const today = getTodayUtcKey();
  const oralLimit = Number(env && env.MAX_ORAL_EXAMS_PER_DAY) || 5;
  const userQuota = await incrementAndCheckQuota(env, `oral:${today}:${clientHash}`, oralLimit);
  if (!userQuota.allowed) {
    return jsonResponse({
      ok: false,
      error: 'הגעת למכסת פיילוט הבחינות בעל-פה היומית (5 ביום). נסה שוב מחר או עם מפתח BYOK.',
      quota: userQuota,
    }, 429, allowedOrigin);
  }

  const chapterNumber = Math.min(10, Math.max(1, Number(body.chapterNumber) || 1));
  const topicTitle = scrubPii(String(body.topicTitle || `פרק ${chapterNumber}`)).slice(0, 120);
  const systemPrompt = buildOralExamSystemPrompt(chapterNumber, topicTitle);

  const sessionPayload = {
    model: MODELS.ORAL_EXAM_LIVE,
    system_instruction: systemPrompt,
    config: {
      response_modalities: ['AUDIO', 'TEXT'],
      language_code: 'he-IL',
      voice_name: 'ProfYossiDeep',
      max_session_duration_seconds: 180,
      turn_limit: 3,
    },
  };

  try {
    const upstream = await fetch(LIVE_SESSION_API_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': keyRes.apiKey,
      },
      body: JSON.stringify(sessionPayload),
    });

    if (!upstream.ok) {
      return jsonResponse({
        ok: false,
        error: 'לא ניתן לפתוח כרגע סשן שמע חי מול פרופ\' יוסי.',
        upstreamStatus: upstream.status,
      }, 502, allowedOrigin);
    }

    const liveData = await upstream.json();
    return jsonResponse({
      ok: true,
      mode: keyRes.mode,
      model: MODELS.ORAL_EXAM_LIVE,
      maxDurationSec: 180,
      chapterNumber,
      topicTitle,
      ephemeralSession: {
        sessionId: liveData.session_id || liveData.name || null,
        wsUrl: liveData.websocket_url || null,
        ephemeralToken: liveData.ephemeral_token || null,
        expiresAt: liveData.expires_at || new Date(Date.now() + 185000).toISOString(),
      },
      quotaRemaining: Math.max(0, userQuota.limit - userQuota.count),
    }, 200, allowedOrigin);
  } catch (_err) {
    return jsonResponse({
      ok: false,
      error: 'תקשורת ה-Live אינה זמינה כרגע.',
      offlineFallbackRecommended: true,
    }, 503, allowedOrigin);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin') || '';
    const allowedOrigin = validateOrigin(origin, env);

    if (request.method === 'OPTIONS') {
      if (origin && !allowedOrigin) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, { status: 204, headers: buildSecurityHeaders(allowedOrigin) });
    }

    if (origin && !allowedOrigin) {
      return jsonResponse({ ok: false, error: 'Origin not allowed by OpenU Quest CORS policy.' }, 403, null);
    }

    if (url.pathname === '/api/v10/health' && request.method === 'GET') {
      return jsonResponse({
        ok: true,
        service: 'openu-quest-v10-optin-ai-proxy',
        version: '10.0.0',
        localModelsRequired: false,
        dec2026Compliant: true,
        interactionsApi: true,
        models: MODELS,
        byokSupported: true,
        piiScrubbingEnabled: true,
      }, 200, allowedOrigin);
    }

    // Require explicit Opt-In header on all AI mutation endpoints
    const optIn = request.headers.get('X-OpenU-OptIn');
    if (optIn !== 'true') {
      return jsonResponse({
        ok: false,
        error: 'שירותי Cloud AI הם אופציונליים (Opt-In) בלבד ודורשים אישור מפורש של המשתמש בהגדרות.',
      }, 403, allowedOrigin);
    }

    const rawClient = request.headers.get('X-OpenU-Client-Id') || request.headers.get('CF-Connecting-IP') || 'anon';
    const clientHash = await hashClientId(rawClient);

    if (url.pathname === '/api/v10/grade-open-answer' && request.method === 'POST') {
      return handleGradeOpenAnswer(request, env, allowedOrigin, clientHash);
    }

    if (url.pathname === '/api/v10/oral-exam/session' && request.method === 'POST') {
      return handleOralExamSession(request, env, allowedOrigin, clientHash);
    }

    return jsonResponse({ ok: false, error: 'Endpoint not found.' }, 404, allowedOrigin);
  },
};
