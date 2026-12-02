/**
 * OpenU Quest — Wave 9 Agent 03:
 * Dialogue Copywriting, Hebrew Pronunciation Lexicon & Speech Flow Formatter Engine
 *
 * Canonical Namespace: window.OpenU.Wave9.DialogueFlowAndPronunciation
 * Wave 9 Contract: version "9.0.0", agentId "w9_03", init(appContext), mount(containerEl, params), cleanup(), getHealthStatus()
 * Integrates seamlessly with Agent 05 (Voices), Agent 06 (Settings), Agent 07 (Micro-Videos) & Agent 10 (Integrator).
 */
(function initWave9Agent03DialogueFlowAndPronunciation(globalObj) {
  'use strict';

  const OpenU = globalObj.OpenU = globalObj.OpenU || {};
  OpenU.Wave9 = OpenU.Wave9 || {};
  OpenU.Wave8 = OpenU.Wave8 || {};

  if (!OpenU.EventBus) {
    const listeners = new Map();
    OpenU.EventBus = {
      on(ev, fn) {
        if (!listeners.has(ev)) listeners.set(ev, new Set());
        listeners.get(ev).add(fn);
        return () => listeners.get(ev) && listeners.get(ev).delete(fn);
      },
      emit(ev, payload) {
        const set = listeners.get(ev);
        if (set) set.forEach((fn) => { try { fn(payload); } catch (_) {} });
      }
    };
  }

  // Built-in core Pronunciation & Prosody Lexicon (also expandable via bundle in init())
  const DEFAULT_HEBREW_VOCALIZED = {
    'תהליכון': 'תַּהֲלִיכוֹן',
    'תהליכונים': 'תַּהֲלִיכוֹנִים',
    'תהליכוני': 'תַּהֲלִיכוֹנֵי',
    'פסיקה': 'פְּסִיקָה',
    'פסיקות': 'פְּסִיקוֹת',
    'פסיקת': 'פְּסִיקַת',
    'מחיצה': 'מְחִיצָה',
    'מחיצות': 'מְחִיצוֹת',
    'דפדוף': 'דִּפְדּוּף',
    'קיפאון': 'קִפָּאוֹן',
    'סמפור': 'סֶמָפוֹר',
    'סמפורים': 'סֶמָפוֹרִים',
    'אוגר': 'אוֹגֵר',
    'אוגרים': 'אוֹגְרִים',
    'חוצץ': 'חוֹצֵץ',
    'תזמון': 'תִּזְמוּן',
    'מתזמן': 'מְתַזְמֵן',
    'מנעול': 'מַנְעוּל',
    'הרעבה': 'הַרְעָבָה',
    'ריבוב': 'רִבּוּב',
    'הפקעה': 'הַפְקָעָה',
    'מכולה': 'מְכוֹלָה',
    'מכולות': 'מְכוֹלוֹת',
    'קרנל': 'קֶרְנֶל',
    'גרעין': 'גַּרְעִין',
    'מסגרת': 'מִסְגֶּרֶת',
    'מטמון': 'מַטְמוֹן',
    'מחסנית': 'מַחְסָנִית',
    'אפיק': 'אָפִיק',
    'עגינה': 'עֲגִינָה',
    'קוונטום': 'קְוַונְטוּם',
    'היסט': 'הֶסֵּט',
    'זיקה': 'זִיקָה',
    'קוהרנטיות': 'קוֹהֶרֶנְטִיּוּת',
    'וירטואליזציה': 'וִירְטוּאָלִיזַצְיָה',
    'היפרווייזור': 'הַיְפֶּרְוַויְזוֹר',
    'תקורה': 'תְּקוּרָה',
    'ניצולת': 'נְצִילוּת',
    'החלפת הקשר': 'הַחְלָפַת הֶקְשֵׁר',
    'קטע קריטי': 'קֶטַע קְרִיטִי',
    'מניעה הדדית': 'מְנִיעָה הֲדָדִית',
    'שיתוף מדומה': 'שִׁיתּוּף מְדֻמֶּה',
    'סדרה בטוחה': 'סִדְרָה בְּטוּחָה',
    'קריאת מערכת': 'קְרִיאַת מַעֲרֶכֶת'
  };

  const DEFAULT_CS_PHONETIC = {
    'CPU': 'סִי-פִּי-יוּ',
    'RAM': 'רָאם',
    'MMU': 'אֶם-אֶם-יוּ',
    'TLB': 'טִי-אֶל-בִּי',
    'DMA': 'דִּי-אֶם-אֵיי',
    'TRAP': 'טְרָאפּ',
    'PSW': 'פִּי-אֶס-דַּבְּלְיוּ',
    'PCB': 'פִּי-סִי-בִּי',
    'IRQ': 'אַיי-אָר-קְיוּ',
    'I/O': 'אַיי-אוֹ',
    'Inode': 'אַיי-נוֹד',
    'Inodes': 'אַיי-נוֹדְס',
    'xv6': 'אֶקְס-וִי-סִיקְס',
    'POSIX': 'פּוֹזִיקְס',
    'UNIX': 'יוּנִיקְס',
    'Linux': 'לִינוּקְס',
    'RAID': 'רֵייד',
    'XOR': 'אֶקְס-אוֹר',
    'MESI': 'מֵסִי',
    'Hoare': 'הוֹאר',
    'Mesa': 'מֶסָה',
    'BusRd': 'בּאס רִיד',
    'BusRdX': 'בּאס רִיד אֶקְס',
    'Ambient Authority': 'סמכות סביבתית (אַמְבּיֶנְט אוֹתוֹרִיטִי)',
    'trapret': 'טְראפּ רֶט',
    'namex': 'נֵיים אֶקְס',
    'PLE': 'פּי אֶל אִי',
    'vruntime': 'וִי ראנְטַיים',
    'WSClock': 'דַבּלְיוּ אֶס קְלוֹק',
    'swtch': 'סְוִויץ׳',
    'EPT': 'אִי פּי טִי',
    'Inode': 'אַיינוֹד',
    'Copy-on-Write': 'קוֹפּי אוֹן רַייט',
    'Belady': 'בּלַאדִי',
    'CFS': 'סִי-אֶף-אֶס',
    'EPT': 'אִי-פִּי-טִי',
    'VT-x': 'וִי-טִי-אֶקְס',
    'VM': 'וִי-אֶם',
    'VMM': 'וִי-אֶם-אֶם',
    'Hypervisor': 'הַיְפֶּרְוַויְזוֹר',
    'ACL': 'אֵיי-סִי-אֶל',
    'Capabilities': 'קֵייפָּבִּילִיטִיז',
    'SETUID': 'סֶט-יוּ-אַיי-דִּי',
    'POLA': 'פּוֹלָה',
    'Docker': 'דּוֹקֶר',
    'Namespaces': 'נֵיימְסְפֵּייסֵס',
    'cgroups': 'סִי-גְּרוּפְּס',
    'OverlayFS': 'אוֹבֶרְלֵיי-אֶף-אֶס',
    'WSClock': 'דַּבְּלְיוּ-אֶס-קְלוֹק',
    'LRU': 'אֶל-אָר-יוּ',
    'FIFO': 'פַייפוֹ',
    'SJF': 'אֶס-גֵ\'יי-אֶף',
    'SRTN': 'אֶס-אָר-טִי-אֶן',
    'Round-Robin': 'רָאוּנְד-רוֹבִּין',
    'ULT': 'יוּ-אֶל-טִי',
    'KLT': 'קֵיי-אֶל-טִי',
    'IPC': 'אַיי-פִּי-סִי',
    'FDT': 'אֶף-דִּי-טִי',
    'SFT': 'אֶס-אֶף-טִי',
    'FTL': 'אֶף-טִי-אֶל',
    'SSD': 'אֶס-אֶס-דִּי',
    'HDD': 'אֵייץ\'-דִּי-דִּי',
    'RAG': 'אָר-אֵיי-גִ\'י',
    'KSM': 'קֵיי-אֶס-אֶם',
    'Mutex': 'מְיוּטֶקְס',
    'Semaphore': 'סֶמָפוֹר',
    'Spinlock': 'סְפִּינְלוֹק',
    'Deadlock': 'דֶּדְלוֹק',
    'Thrashing': 'תְרָאשִׁינְג',
    'vruntime': 'וִי-רָאן-טַיְים',
    'User Mode': 'יוּזֶר מוֹד',
    'Kernel Mode': 'קֶרְנֶל מוֹד',
    'Page Fault': 'פֵּייג\' פוֹלְט',
    'Context Switch': 'קוֹנְטֶקְסְט סְוִויץ\'',
    'VM Exit': 'וִי-אֶם אֶקְזִיט',
    'fork()': 'פוֹרְק',
    'exec()': 'אֶקְזֶק',
    'read()': 'רִיד',
    'write()': 'רַיְיט',
    'kill()': 'קִיל',
    'swtch()': 'סְוִויץ\''
  };

  const CHARACTER_STYLES = {
    avital: { displayName: 'אביטל', gender: 'female', baseWpm: 135, recommendedRate: 1.0, recommendedPitch: 1.05, pauseSentenceMs: 420 },
    yair: { displayName: 'יאיר', gender: 'male', baseWpm: 140, recommendedRate: 1.02, recommendedPitch: 0.94, pauseSentenceMs: 380 },
    maayan: { displayName: 'מעיין', gender: 'female_young', baseWpm: 145, recommendedRate: 1.04, recommendedPitch: 1.18, pauseSentenceMs: 360 },
    dino: { displayName: 'דינו', gender: 'male_light', baseWpm: 145, recommendedRate: 1.06, recommendedPitch: 1.04, pauseSentenceMs: 340 },
    yossi: { displayName: 'פרופ׳ יוסי', gender: 'male_mature', baseWpm: 122, recommendedRate: 0.94, recommendedPitch: 0.85, pauseSentenceMs: 480 }
  };

  const state = {
    initialized: false,
    speechRate: 1.0,
    hebrewLexicon: Object.assign({}, DEFAULT_HEBREW_VOCALIZED),
    englishLexicon: Object.assign({}, DEFAULT_CS_PHONETIC),
    bundle: null,
    turnIndex: new Map(),
    unsubs: []
  };

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function cleanDisplayHtml(rawHtml) {
    let s = String(rawHtml || '');
    s = s.replace(/חוטי ליבה/g, 'תהליכונים').replace(/חוט ליבה/g, 'תהליכון');
    s = s.replace(/\b([לבהומכש])\s+(תהליכו(?:ן|נים|ני))/g, '$1$2');
    s = s.replace(/#ffffff/gi, 'rgb(255,255,255)');
    const forbidden = [
      'בגובה העיניים', '-36px', 'היסט אגודל', 'פתח דוגמת קרנל',
      'מוקש מבחן וסינתזה', 'Hot-Retry', 'זורם זורם', 'תכלס', '60FPS', 'FSRS'
    ];
    forbidden.forEach((term) => {
      s = s.replace(new RegExp(escapeRegex(term), 'gi'), '');
    });

    // Clean any stray LaTeX tokens
    const latexPairs = [
      [/\\implies\b/g, '⇒'], [/\\rightarrow\b/g, '→'], [/\\to\b/g, '→'],
      [/\\dots\b/g, '…'], [/\\ge\b/g, '≥'], [/\\le\b/g, '≤'],
      [/\\times\b/g, '×'], [/\\neq\b/g, '≠'], [/\\tau\b/g, 'τ']
    ];
    latexPairs.forEach(([rx, rep]) => { s = s.replace(rx, rep); });
    s = s.replace(/\$\$/g, '').replace(/\$/g, '');
    s = s.replace(/\s+([.,?!:;])/g, '$1');
    s = s.replace(/ {2,}/g, ' ').trim();
    return s;
  }

  function stripTagsToPlain(htmlStr) {
    return String(htmlStr || '')
      .replace(/<br\s*\/?>/gi, '. ')
      .replace(/<\/p>\s*<p[^>]*>/gi, '. ')
      .replace(/<\/?(?:span|strong|em|b|i|code)[^>]*>/gi, '').replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function applyPronunciationLexicon(plainText) {
    let spoken = String(plainText || '');
    const mathSpoken = [
      ['⇒', ' גורר '], ['→', ' עובר אל '], ['↔', ' אם ורק אם '],
      ['≥', ' גדול או שווה ל- '], ['≤', ' קטן או שווה ל- '],
      ['≠', ' שונה מ- '], ['×', ' כפול '], ['…', ', וכן הלאה, '],
      ['⊕', ' אקס-אור '], ['τ', ' טאו '], ['Δ', ' דלתא ']
    ];
    mathSpoken.forEach(([sym, he]) => { spoken = spoken.split(sym).join(he); });

    const engKeys = Object.keys(state.englishLexicon).sort((a, b) => b.length - a.length);
    engKeys.forEach((k) => {
      const rx = k.endsWith('()')
        ? new RegExp(escapeRegex(k), 'g')
        : new RegExp(`(?<![A-Za-z0-9_])${escapeRegex(k)}(?![A-Za-z0-9_])`, 'g');
      spoken = spoken.replace(rx, state.englishLexicon[k]);
    });

    const hebKeys = Object.keys(state.hebrewLexicon).sort((a, b) => b.length - a.length);
    hebKeys.forEach((k) => {
      const rx = new RegExp(`(?<![\\u0590-\\u05FF])${escapeRegex(k)}(?![\\u0590-\\u05FF])`, 'g');
      spoken = spoken.replace(rx, state.hebrewLexicon[k]);
    });

    spoken = spoken.replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF]+/gu, '');
    spoken = spoken.replace(/\s+([.,?!:;])/g, '$1').replace(/\s+/g, ' ').trim();
    return spoken;
  }

  function splitBreathChunks(spokenText) {
    const raw = String(spokenText || '').split(/(?<=[.!?—])\s+/).map((x) => x.trim()).filter(Boolean);
    const out = [];
    raw.forEach((seg) => {
      if (seg.split(/\s+/).length <= 20) {
        out.push(seg);
      } else {
        const parts = seg.split(/(?<=,)\s+/).map((x) => x.trim()).filter(Boolean);
        let buf = '';
        parts.forEach((p) => {
          if (buf && (buf + ' ' + p).split(/\s+/).length > 18) {
            out.push(buf);
            buf = p;
          } else {
            buf = buf ? (buf + ' ' + p) : p;
          }
        });
        if (buf) out.push(buf);
      }
    });
    return out;
  }

  function estimateReadingDurationMs(spokenText, characterId, rateOverride) {
    const style = CHARACTER_STYLES[characterId] || CHARACTER_STYLES.avital;
    const rate = Math.max(0.5, Math.min(2.0, Number(rateOverride || state.speechRate || 1.0)));
    const words = String(spokenText || '').split(/\s+/).filter(Boolean).length;
    const chunks = splitBreathChunks(spokenText);
    const msPerWord = Math.round(60000 / style.baseWpm);
    const baseMs = words * msPerWord + chunks.length * style.pauseSentenceMs;
    return Math.max(2400, Math.round(baseMs / rate));
  }

  function formatSpeechBubble(rawHtml, characterId, options) {
    const opts = options || {};
    const displayHtml = cleanDisplayHtml(rawHtml);
    const plain = stripTagsToPlain(displayHtml);
    const ttsText = applyPronunciationLexicon(plain);
    const breathChunks = splitBreathChunks(ttsText);
    const wordCount = ttsText ? ttsText.split(/\s+/).length : 0;
    const estimatedDurationMs = estimateReadingDurationMs(ttsText, characterId, opts.rate);
    const prosodyProfile = CHARACTER_STYLES[characterId] || CHARACTER_STYLES.avital;
    return { displayHtml, ttsText, breathChunks, wordCount, estimatedDurationMs, prosodyProfile };
  }

  function indexBundle(bundle) {
    state.bundle = bundle;
    state.turnIndex.clear();
    if (!bundle) return;
    if (bundle.pronunciationLexicon) {
      if (bundle.pronunciationLexicon.hebrewVocalized) {
        Object.assign(state.hebrewLexicon, bundle.pronunciationLexicon.hebrewVocalized);
      }
      if (bundle.pronunciationLexicon.csEnglishPhonetic) {
        Object.assign(state.englishLexicon, bundle.pronunciationLexicon.csEnglishPhonetic);
      }
    }
    (bundle.subchapters || []).forEach((sc) => {
      (sc.topics || []).forEach((tp) => {
        (tp.dialogueThread || []).forEach((turn) => {
          const key = `${sc.subchapterId}::${tp.topicId}::${turn.turnId}`;
          state.turnIndex.set(key, turn);
        });
      });
    });
  }

  function getPolishedTurn(subchapterId, topicId, turnId) {
    return state.turnIndex.get(`${subchapterId}::${topicId}::${turnId}`) || null;
  }

  function cleanup() {
    state.unsubs.forEach((fn) => { try { fn(); } catch (_) {} });
    state.unsubs = [];
  }

  function init(appContext) {
    cleanup();
    const ctx = appContext || {};
    if (ctx.bundle) indexBundle(ctx.bundle);
    else if (OpenU.Wave9.PolishedDialoguesBundle) indexBundle(OpenU.Wave9.PolishedDialoguesBundle);

    state.unsubs.push(OpenU.EventBus.on('voice:rateChanged', (ev) => {
      if (ev && typeof ev.rate === 'number') state.speechRate = ev.rate;
    }));
    state.unsubs.push(OpenU.EventBus.on('settings:changed', (ev) => {
      const sr = ev && (typeof ev.speechRate === 'number' ? ev.speechRate : (ev.settings && typeof ev.settings.speechRate === 'number' ? ev.settings.speechRate : null));
      if (sr !== null) state.speechRate = sr;
    }));
    state.initialized = true;
    return DialogueFlowAndPronunciation;
  }

  function mount(containerEl, params) {
    if (!containerEl) return { cleanup };
    const p = params || {};
    const sample = formatSpeechBubble(
      p.html || 'בואו נבין איך ה-<span dir="ltr" style="unicode-bidi: isolate;">MMU</span> וה-<span dir="ltr" style="unicode-bidi: isolate;">TLB</span> מתרגמים כתובת וירטואלית ללא פסיקת דף.',
      p.characterId || 'avital'
    );
    containerEl.innerHTML = `
      <div dir="rtl" style="background:rgb(255,255,255);color:rgb(15,23,42);border:2px solid rgb(226,232,240);border-radius:16px;padding:14px;font-family:inherit;">
        <div style="font-weight:800;margin-bottom:6px;">${sample.prosodyProfile.displayName}</div>
        <div style="line-height:1.6;margin-bottom:8px;">${sample.displayHtml}</div>
        <div style="font-size:12px;color:rgb(71,85,105);background:rgb(248,250,252);padding:8px;border-radius:10px;">
          הגייה מכוילת: ${sample.ttsText} (${sample.wordCount} מילים • ${(sample.estimatedDurationMs / 1000).toFixed(1)} שנ׳)
        </div>
      </div>
    `;
    return { cleanup };
  }

  function getHealthStatus() {
    return {
      ok: true,
      wave: '9.0.0',
      agentId: 'w9_03',
      initialized: state.initialized,
      speechRate: state.speechRate,
      lexiconSize: Object.keys(state.hebrewLexicon).length + Object.keys(state.englishLexicon).length,
      indexedTurns: state.turnIndex.size
    };
  }

  const DialogueFlowAndPronunciation = {
    version: '9.0.0',
    agentId: 'w9_03',
    init,
    mount,
    cleanup,
    getHealthStatus,
    cleanDisplayHtml,
    applyPronunciationLexicon,
    splitBreathChunks,
    estimateReadingDurationMs,
    formatSpeechBubble,
    getPolishedTurn,
    getCharacterVoiceStyle(id) { return CHARACTER_STYLES[id] || CHARACTER_STYLES.avital; },
    getPronunciationLexicon() {
      return {
        hebrewVocalized: Object.assign({}, state.hebrewLexicon),
        csEnglishPhonetic: Object.assign({}, state.englishLexicon)
      };
    }
  };

  OpenU.Wave9.DialogueFlowAndPronunciation = DialogueFlowAndPronunciation;
  // Backwards-compatibility alias under Wave8
  OpenU.Wave8.SpeechFlowFormatter = DialogueFlowAndPronunciation;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DialogueFlowAndPronunciation;
  }
})(typeof window !== 'undefined' ? window : globalThis);
