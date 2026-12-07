
  (function () {
    'use strict';
    window.OpenU = window.OpenU || {};
    window.OpenU.Wave8 = window.OpenU.Wave8 || {};
    window.OpenU.Wave9 = window.OpenU.Wave9 || {};
    window.OpenU.Wave10 = window.OpenU.Wave10 || {};
    window.OpenU.Wave11 = window.OpenU.Wave11 || {};

    if (!window.OpenU.EventBus) {
      var listeners = Object.create(null);
      window.OpenU.EventBus = {
        on: function (evt, fn) {
          if (!evt || typeof fn !== 'function') return function () {};
          if (!listeners[evt]) listeners[evt] = [];
          listeners[evt].push(fn);
          return function () { var a = listeners[evt]; if (!a) return; var i = a.indexOf(fn); if (i !== -1) a.splice(i, 1); };
        },
        off: function (evt, fn) { var a = listeners[evt]; if (!a) return; var i = a.indexOf(fn); if (i !== -1) a.splice(i, 1); },
        emit: function (evt, payload) { var a = listeners[evt]; if (!a) return; a.slice().forEach(function (fn) { try { fn(payload); } catch (_e) {} }); }
      };
    }

    /* Android Safe-Area Insets Receiver (called by MainActivity.java) */
    window.__openuSetSafeInsets = function (topPx, bottomPx) {
      try {
        document.documentElement.style.setProperty('--android-inset-top', Math.max(0, Number(topPx) || 0) + 'px');
        document.documentElement.style.setProperty('--android-inset-bottom', Math.max(0, Number(bottomPx) || 0) + 'px');
      } catch (_e) {}
    };

    /* Native Android TextToSpeech Polyfill for WebView (where window.speechSynthesis is absent) */
    if (window.OpenUNative && typeof window.OpenUNative.speak === 'function') {
      var nativeUtterances = Object.create(null);
      var nativeUttSeq = 0;
      var nativeSpeaking = false;

      window.__openuNativeTtsEvent = function (uttId, evtType) {
        var u = nativeUtterances[uttId];
        if (evtType === 'start') {
          nativeSpeaking = true;
          if (u && typeof u.onstart === 'function') try { u.onstart({ type: 'start', utterance: u }); } catch (_e) {}
        } else if (evtType === 'end' || evtType === 'error') {
          nativeSpeaking = false;
          delete nativeUtterances[uttId];
          if (u) {
            var cb = evtType === 'error' ? u.onerror : u.onend;
            if (typeof cb === 'function') try { cb({ type: evtType, utterance: u }); } catch (_e2) {}
          }
        }
      };

      if (typeof window.SpeechSynthesisUtterance !== 'function') {
        window.SpeechSynthesisUtterance = function (text) {
          this.text = String(text || '');
          this.lang = 'he-IL';
          this.rate = 1.0;
          this.pitch = 1.0;
          this.volume = 1.0;
          this.voice = null;
          this.onstart = null;
          this.onend = null;
          this.onerror = null;
        };
      }

      var syntheticVoices = [
        { name: 'Android Hebrew Female (Avital)', lang: 'he-IL', localService: true, default: true, voiceURI: 'android-he-f' },
        { name: 'Android Hebrew Male (Yair)', lang: 'he-IL', localService: true, default: false, voiceURI: 'android-he-m' }
      ];

      var nativeSynth = {
        get speaking() { return nativeSpeaking; },
        get pending() { return false; },
        get paused() { return false; },
        onvoiceschanged: null,
        getVoices: function () { return syntheticVoices.slice(); },
        cancel: function () {
          nativeSpeaking = false;
          nativeUtterances = Object.create(null);
          try { window.OpenUNative.stopSpeaking(); } catch (_e) {}
        },
        pause: function () { this.cancel(); },
        resume: function () {},
        speak: function (utt) {
          if (!utt || !utt.text) return;
          var id = 'nu_' + (++nativeUttSeq);
          nativeUtterances[id] = utt;
          var rate = Math.max(0.65, Math.min(1.5, Number(utt.rate) || 1.0));
          var pitch = Math.max(0.75, Math.min(1.3, Number(utt.pitch) || 1.0));
          try {
            window.OpenUNative.speak(id, String(utt.text), rate, pitch);
          } catch (_e) {
            window.__openuNativeTtsEvent(id, 'error');
          }
        },
        addEventListener: function () {},
        removeEventListener: function () {}
      };

      try {
        Object.defineProperty(window, 'speechSynthesis', {
          configurable: true,
          get: function () { return nativeSynth; }
        });
      } catch (_e) {
        window.speechSynthesis = nativeSynth;
      }
    }
  })();
  