/**
 * w10_08_optin_cloud_ai_client.module.js
 * ======================================
 * Agent 08 (Wave 10 — OpenU Quest v10 Lean Production)
 * Ultra-lean Opt-In Cloud AI Client SDK (ZERO local models, ZERO hardcoded API keys).
 *
 * Capabilities (strictly Opt-In, with 100% offline deterministic fallback):
 * 1. "בדוק את התשובה הפתוחה שלי" — Open-answer rubric grading via `gemini-decision-1` (0 output tokens).
 * 2. "בחינה בעל-פה של 3 דקות עם פרופ' יוסי" — 180-second Oral Exam Pilot via `gemini-3.8-live`.
 *
 * Namespace: window.OpenU.Wave10.OptInCloudAI
 * Security:  OWASP-clean (0 eval, 0 new Function, client-side PII scrubbing, BYOK kept in-memory/sessionStorage only).
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    window.OpenU = window.OpenU || {};
    window.OpenU.Wave10 = window.OpenU.Wave10 || {};
    window.OpenU.Wave10.OptInCloudAI = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const ORAL_EXAM_BANKS = {
    1: [
      'הסבר בקצרה מה ההבדל בין מצב משתמש (User Mode) למצב גרעין (Kernel Mode), ומדוע פקודת TRAP נדרשת למעבר ביניהם.',
      'מהם השלבים העיקריים שמתרחשים בחומרה ובקרנל מרגע שתהליך מבצע קריאת מערכת read() ועד החזרה למצב משתמש?',
      'השווה בין ארכיטקטורת קרנל מונוליטי (כמו Linux) למיקרו-קרנל (כמו MINIX 3) בהיבט של ביצועים ובידוד תקלות.'
    ],
    2: [
      'מה ההבדל המהותי בין תהליכונים במרחב המשתמש (ULT) לבין תהליכונים בגרעין (KLT) בעת קריאת מערכת חוסמת?',
      'מהו תנאי מרוץ (Race Condition) וכיצד מנעול Mutex או סמפור מונעים אותו בקטע קריטי?',
      'מדוע אלגוריתם SJF עלול לגרום להרעבה וכיצד Round-Robin פותר זאת?'
    ],
    3: [
      'תאר את תפקיד ה-MMU וה-TLB בתרגום כתובת וירטואלית לכתובת פיזית.',
      'מה ההבדל בין פגיעת דף (Page Fault) לבין החטאת TLB (TLB Miss)?',
      'כיצד מנגנון Copy-on-Write (COW) מייעל את קריאת המערכת fork()?'
    ],
    6: [
      'מהם ארבעת התנאים של קופמן לקיום קיפאון, ומדוע שלילת תנאי אחד בלבד מספיקה למניעה?',
      'מה ההבדל בין מצב לא-בטוח (Unsafe State) לבין מצב קיפאון (Deadlock) באלגוריתם הבנקאי?',
      'כיצד מספור גלובלי עולה של משאבים מונע מתמטית המתנה מעגלית?'
    ]
  };

  function scrubClientPii(text) {
    if (typeof text !== 'string') return '';
    return text
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[REDACTED_EMAIL]')
      .replace(/(?:\+972|972|0)(?:[-\s]?(?:5\d|[23489]))(?:[-\s]?\d){7}\b/g, '[REDACTED_PHONE]')
      .replace(/\b\d{9}\b/g, '[REDACTED_ID]')
      .replace(/\bAIza[0-9A-Za-z\-_]{20,}\b/g, '[REDACTED_KEY]')
      .replace(/חוטי\s+ליבה/g, 'תהליכונים')
      .trim();
  }

  function gradeOfflineDeterministic(rubricPoints, studentAnswer) {
    const clean = scrubClientPii(studentAnswer).toLowerCase();
    const matched = [];
    const missing = [];
    (Array.isArray(rubricPoints) ? rubricPoints : []).forEach(function (pt) {
      const raw = String(pt || '').trim();
      if (!raw) return;
      const toks = raw.toLowerCase().split(/[\s,.;:()\[\]\/\-]+/).filter(function (t) { return t.length >= 3; });
      const hits = toks.filter(function (t) { return clean.includes(t); });
      if (toks.length > 0 && hits.length >= Math.max(1, Math.ceil(toks.length * 0.35))) {
        matched.push(raw);
      } else {
        missing.push(raw);
      }
    });

    const total = matched.length + missing.length;
    const ratio = total > 0 ? matched.length / total : (clean.length >= 40 ? 0.7 : 0.3);
    let label = 'MISSING_CORE';
    let scorePct = 35;
    let badgeHe = 'חסר מנגנון הליבה';
    if (ratio >= 0.8) {
      label = 'FULL_CREDIT';
      scorePct = 100;
      badgeHe = 'תשובה מלאה ומדויקת';
    } else if (ratio >= 0.45) {
      label = 'PARTIAL_CREDIT';
      scorePct = 70;
      badgeHe = 'תשובה חלקית — כיוון נכון';
    }

    return {
      ok: true,
      mode: 'offline_rubric',
      piiScrubbed: true,
      result: {
        decisionLabel: label,
        scorePct: scorePct,
        badgeHe: badgeHe,
        summaryHe: 'בדיקה מקומית מהירה מול נקודות המחוון (ללא שליחה לענן). הפעל Cloud AI בהגדרות לבדיקה סמנטית מלאה.',
        matchedRubricPoints: matched,
        missingRubricPoints: missing,
        outputTokensUsed: 0,
        model: 'offline-rubric-matcher'
      }
    };
  }

  class OptInCloudAIClient {
    constructor() {
      this.optInEnabled = false;
      this.proxyBaseUrl = '';
      this._byokKey = '';
      this.clientId = 'c_' + Math.random().toString(36).slice(2, 10);
      this._oralTimer = null;
      this._oralRemainingSec = 180;
      this._mountedEl = null;
    }

    init(config) {
      const cfg = config || {};
      this.proxyBaseUrl = String(cfg.proxyBaseUrl || '').replace(/\/+$/, '');
      this.optInEnabled = Boolean(cfg.optInEnabled);
      if (cfg.byokKey) this.setByokKey(cfg.byokKey);
      return this;
    }

    setOptIn(enabled) {
      this.optInEnabled = Boolean(enabled);
      return this.optInEnabled;
    }

    setByokKey(key) {
      const trimmed = String(key || '').trim();
      this._byokKey = trimmed;
      try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
          if (trimmed) window.sessionStorage.setItem('openu_v10_byok_session', trimmed);
          else window.sessionStorage.removeItem('openu_v10_byok_session');
        }
      } catch (_e) {}
    }

    getByokKey() {
      if (this._byokKey) return this._byokKey;
      try {
        if (typeof window !== 'undefined' && window.sessionStorage) {
          return window.sessionStorage.getItem('openu_v10_byok_session') || '';
        }
      } catch (_e) {}
      return '';
    }

    async gradeOpenAnswer({ questionPrompt, rubricPoints, referenceAnswer, studentAnswer }) {
      const cleanAnswer = scrubClientPii(studentAnswer);
      if (cleanAnswer.length < 8) {
        return { ok: false, error: 'יש להזין לפחות 8 תווים לפני הבדיקה.' };
      }

      if (!this.optInEnabled || !this.proxyBaseUrl || typeof fetch !== 'function') {
        return gradeOfflineDeterministic(rubricPoints, cleanAnswer);
      }

      const headers = {
        'Content-Type': 'application/json',
        'X-OpenU-OptIn': 'true',
        'X-OpenU-Client-Id': this.clientId
      };
      const byok = this.getByokKey();
      if (byok) headers['X-OpenU-BYOK-Key'] = byok;

      try {
        const res = await fetch(this.proxyBaseUrl + '/api/v10/grade-open-answer', {
          method: 'POST',
          headers: headers,
          body: JSON.stringify({
            questionPrompt: scrubClientPii(questionPrompt || ''),
            rubricPoints: rubricPoints || [],
            referenceAnswer: scrubClientPii(referenceAnswer || ''),
            studentAnswer: cleanAnswer
          })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          const fallback = gradeOfflineDeterministic(rubricPoints, cleanAnswer);
          fallback.cloudNotice = data.error || 'הענן אינו זמין כרגע — מוצגת בדיקת מחוון מקומית.';
          return fallback;
        }
        return data;
      } catch (_e) {
        const fallback = gradeOfflineDeterministic(rubricPoints, cleanAnswer);
        fallback.cloudNotice = 'אין חיבור רשת כרגע — מוצגת בדיקת מחוון מקומית.';
        return fallback;
      }
    }

    async startOralExamSession({ chapterNumber, topicTitle }) {
      const ch = Number(chapterNumber) || 1;
      const questions = ORAL_EXAM_BANKS[ch] || ORAL_EXAM_BANKS[1];

      if (!this.optInEnabled || !this.proxyBaseUrl || typeof fetch !== 'function') {
        return {
          ok: true,
          mode: 'offline_simulation',
          maxDurationSec: 180,
          chapterNumber: ch,
          topicTitle: topicTitle || ('פרק ' + ch),
          questions: questions
        };
      }

      const headers = {
        'Content-Type': 'application/json',
        'X-OpenU-OptIn': 'true',
        'X-OpenU-Client-Id': this.clientId
      };
      const byok = this.getByokKey();
      if (byok) headers['X-OpenU-BYOK-Key'] = byok;

      try {
        const res = await fetch(this.proxyBaseUrl + '/api/v10/oral-exam/session', {
          method: 'POST',
          headers: headers,
          body: JSON.stringify({ chapterNumber: ch, topicTitle: scrubClientPii(topicTitle || '') })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          return {
            ok: true,
            mode: 'offline_simulation',
            maxDurationSec: 180,
            chapterNumber: ch,
            topicTitle: topicTitle || ('פרק ' + ch),
            questions: questions,
            cloudNotice: data.error || 'מצב תרגול מקומי של פרופ\' יוסי פעיל.'
          };
        }
        data.questions = questions;
        return data;
      } catch (_e) {
        return {
          ok: true,
          mode: 'offline_simulation',
          maxDurationSec: 180,
          chapterNumber: ch,
          topicTitle: topicTitle || ('פרק ' + ch),
          questions: questions
        };
      }
    }

    mount(containerEl, params) {
      if (!containerEl) return this;
      this._mountedEl = containerEl;
      const opts = params || {};
      const self = this;

      const sampleRubric = opts.rubricPoints || [
        'הבחנה בין מצב משתמש למצב גרעין',
        'שמירת אוגרי PC ו-PSW על מחסנית הגרעין',
        'קפיצה דרך וקטור הפסיקות לטבלת קריאות המערכת'
      ];

      containerEl.innerHTML = [
        '<div dir="rtl" style="background:#ffffff;color:#0f172a;border:1px solid #e2e8f0;border-radius:16px;padding:18px;font-family:system-ui,sans-serif;display:grid;gap:14px;">',
        '  <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">',
        '    <strong style="font-size:1.05rem;">☁️ בדיקת תשובה פתוחה ובחינה בעל-פה עם פרופ\' יוסי</strong>',
        '    <label style="display:inline-flex;align-items:center;gap:6px;font-size:0.84rem;font-weight:700;cursor:pointer;">',
        '      <input type="checkbox" data-optin ' + (this.optInEnabled ? 'checked' : '') + ' /> הפעל שירות ענן אופציונלי',
        '    </label>',
        '  </div>',
        '  <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px;">',
        '    <div style="font-weight:700;margin-bottom:6px;">שאלה פתוחה לתרגול (פרק 1 — קריאות מערכת):</div>',
        '    <div style="font-size:0.88rem;color:#334155;margin-bottom:8px;">הסבר מה קורה בחומרה ובקרנל כאשר תהליך במצב משתמש מפעיל פקודת <span dir="ltr" style="unicode-bidi:isolate;">TRAP</span> לביצוע קריאת מערכת.</div>',
        '    <textarea data-open-answer rows="3" placeholder="כתוב כאן את התשובה שלך..." style="width:100%;border:1px solid #cbd5e1;border-radius:8px;padding:8px;font-family:inherit;font-size:0.9rem;box-sizing:border-box;"></textarea>',
        '    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">',
        '      <button type="button" data-grade-btn style="border:none;border-radius:10px;padding:9px 14px;background:#4f46e5;color:#fff;font-weight:700;cursor:pointer;">בדוק את התשובה הפתוחה שלי</button>',
        '      <button type="button" data-oral-btn style="border:none;border-radius:10px;padding:9px 14px;background:#0f172a;color:#fff;font-weight:700;cursor:pointer;">🎙️ התחל בחינה בעל-פה (3 דק\') עם פרופ\' יוסי</button>',
        '    </div>',
        '    <div data-grade-out style="margin-top:10px;font-size:0.88rem;"></div>',
        '  </div>',
        '  <div data-oral-box style="display:none;background:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;padding:12px;">',
        '    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">',
        '      <strong>פרופ\' יוסי — בחינה בעל-פה</strong>',
        '      <span data-oral-clock style="font-weight:800;color:#1d4ed8;font-variant-numeric:tabular-nums;">03:00</span>',
        '    </div>',
        '    <div data-oral-q style="font-size:0.9rem;margin-bottom:8px;"></div>',
        '    <button type="button" data-oral-stop style="border:none;border-radius:8px;padding:6px 12px;background:#e11d48;color:#fff;font-weight:700;cursor:pointer;">סיים בחינה</button>',
        '  </div>',
        '</div>'
      ].join('\n');

      const optInChk = containerEl.querySelector('input[data-optin]');
      const ansEl = containerEl.querySelector('textarea[data-open-answer]');
      const gradeBtn = containerEl.querySelector('button[data-grade-btn]');
      const gradeOut = containerEl.querySelector('div[data-grade-out]');
      const oralBtn = containerEl.querySelector('button[data-oral-btn]');
      const oralBox = containerEl.querySelector('div[data-oral-box]');
      const oralClock = containerEl.querySelector('span[data-oral-clock]');
      const oralQ = containerEl.querySelector('div[data-oral-q]');
      const oralStop = containerEl.querySelector('button[data-oral-stop]');

      optInChk.addEventListener('change', function () {
        self.setOptIn(optInChk.checked);
      });

      gradeBtn.addEventListener('click', async function () {
        const res = await self.gradeOpenAnswer({
          questionPrompt: 'הסבר את שלבי פקודת TRAP במעבר ממצב משתמש למצב גרעין.',
          rubricPoints: sampleRubric,
          referenceAnswer: sampleRubric.join('. '),
          studentAnswer: ansEl.value
        });
        if (!res.ok) {
          gradeOut.innerHTML = '<div style="color:#be123c;font-weight:700;">' + res.error + '</div>';
          return;
        }
        const r = res.result;
        gradeOut.innerHTML =
          '<div style="padding:10px;border-radius:8px;background:#ecfdf5;border:1px solid #a7f3d0;">' +
          '<strong>' + r.badgeHe + ' (' + r.scorePct + '%)</strong><br>' +
          '<div>' + r.summaryHe + '</div>' +
          (r.missingRubricPoints.length ? '<div style="margin-top:4px;color:#92400e;">נקודות להשלמה: ' + r.missingRubricPoints.join(' • ') + '</div>' : '') +
          '</div>';
      });

      oralBtn.addEventListener('click', async function () {
        self._stopOralTimer();
        const session = await self.startOralExamSession({ chapterNumber: 1, topicTitle: 'מבוא וקריאות מערכת' });
        oralBox.style.display = 'block';
        oralQ.textContent = 'שאלה 1 מתוך 3: ' + session.questions[0];
        self._oralRemainingSec = session.maxDurationSec || 180;
        self._oralTimer = setInterval(function () {
          self._oralRemainingSec = Math.max(0, self._oralRemainingSec - 1);
          const m = String(Math.floor(self._oralRemainingSec / 60)).padStart(2, '0');
          const s = String(self._oralRemainingSec % 60).padStart(2, '0');
          oralClock.textContent = m + ':' + s;
          if (self._oralRemainingSec <= 0) self._stopOralTimer();
        }, 1000);
      });

      oralStop.addEventListener('click', function () {
        self._stopOralTimer();
        oralBox.style.display = 'none';
      });

      return this;
    }

    _stopOralTimer() {
      if (this._oralTimer) {
        clearInterval(this._oralTimer);
        this._oralTimer = null;
      }
    }

    cleanup() {
      this._stopOralTimer();
      if (this._mountedEl) {
        this._mountedEl.innerHTML = '';
        this._mountedEl = null;
      }
    }
  }

  const singleton = new OptInCloudAIClient();

  return {
    version: '10.0.0',
    agentId: 'agent_08',
    namespace: 'window.OpenU.Wave10.OptInCloudAI',
    scrubClientPii: scrubClientPii,
    gradeOfflineDeterministic: gradeOfflineDeterministic,
    ORAL_EXAM_BANKS: ORAL_EXAM_BANKS,
    client: singleton,
    init: function (cfg) { return singleton.init(cfg); },
    mount: function (el, params) { return singleton.mount(el, params); },
    cleanup: function () { singleton.cleanup(); },
    setOptIn: function (flag) { return singleton.setOptIn(flag); },
    setByokKey: function (key) { singleton.setByokKey(key); },
    gradeOpenAnswer: function (req) { return singleton.gradeOpenAnswer(req); },
    startOralExamSession: function (req) { return singleton.startOralExamSession(req); }
  };
});
