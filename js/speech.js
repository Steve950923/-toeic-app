window.TOEIC = window.TOEIC || {};

// Cross-Platform (iOS PWA / Android / Desktop) Multi-Accent Web Speech Engine
(function () {
  const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  let voices = [];
  let speakingToken = 0;
  let activeUtterances = []; // Keep strong refs to prevent Safari/Chrome GC bug
  let watchdogTimer = null;
  let audioCtx = null;

  function unlockAudioContext() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) {
      // ignore
    }
  }

  function playTestChime() {
    try {
      unlockAudioContext();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(880, now + 0.09); // A5
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    } catch (e) {
      // ignore
    }
  }

  function loadVoices() {
    if (!synth) return;
    const list = synth.getVoices();
    if (list && list.length) voices = list;
  }

  if (synth) {
    loadVoices();
    if (typeof synth.onvoiceschanged !== 'undefined') {
      synth.onvoiceschanged = loadVoices;
    }
  }

  const ACCENT_LANGS = {
    US: 'en-US',
    UK: 'en-GB',
    AU: 'en-AU',
    CA: 'en-CA'
  };

  const NOVELTY_RE = /albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo|fred|good news|grandma|grandpa|jester|junior|kathy|organ|princess|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox/i;

  const PREFERRED_BY_ACCENT = {
    US: [/samantha/i, /ava/i, /allison/i, /nicky/i, /alex/i, /google us english/i, /aria/i, /jenny/i, /guy/i, /david/i, /zira/i],
    UK: [/daniel/i, /serena/i, /martha/i, /arthur/i, /kate/i, /oliver/i, /google uk english/i, /libby/i, /ryan/i, /hazel/i, /george/i],
    AU: [/karen/i, /catherine/i, /gordon/i, /lee/i, /natasha/i, /william/i],
    CA: [/moira/i, /samantha/i, /clara/i, /liam/i]
  };

  function pickVoice(accentCode, speakerRole) {
    if (!voices.length && synth) loadVoices();
    const enVoices = voices.filter((v) => /^en[-_]/i.test(v.lang) && !NOVELTY_RE.test(v.name));
    if (!enVoices.length) return null;

    // Prefer on-device voices (critical for iOS/Android reliability & offline use)
    const localEn = enVoices.filter((v) => v.localService !== false);
    const basePool = localEn.length ? localEn : enVoices;

    const targetLang = (ACCENT_LANGS[accentCode] || 'en-US').toLowerCase();
    let pool = basePool.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith(targetLang));
    if (!pool.length) {
      // On iOS, if target accent isn't installed locally, let iOS pick natively by u.lang
      if (isIOS) return null;
      pool = basePool;
    }

    // Try speaker differentiation if multiple good voices exist
    if (speakerRole === 'M' && pool.length > 1) {
      const male = pool.find((v) => /daniel|alex|arthur|gordon|guy|david|mark|ryan|george|james|william|liam|male/i.test(v.name));
      if (male) return male;
    }
    if (speakerRole === 'W' && pool.length > 1) {
      const female = pool.find((v) => /samantha|serena|karen|martha|ava|allison|nicky|catherine|aria|jenny|zira|hazel|libby|natasha|clara|female/i.test(v.name));
      if (female) return female;
    }

    // Otherwise prefer known natural system voices
    const prefs = PREFERRED_BY_ACCENT[accentCode] || PREFERRED_BY_ACCENT.US;
    for (const re of prefs) {
      const hit = pool.find((v) => re.test(v.name));
      if (hit) return hit;
    }

    // On iOS, avoid picking an unknown/unverified voice object; fallback to native u.lang
    if (isIOS) return null;
    return pool[0];
  }

  function resolveAccent(preferredAccent, itemAccent) {
    if (preferredAccent && preferredAccent !== 'AUTO') return preferredAccent;
    return itemAccent || 'US';
  }

  function clearWatchdog() {
    if (watchdogTimer) {
      clearTimeout(watchdogTimer);
      watchdogTimer = null;
    }
  }

  function buildUtterance(text, accent, rate, speaker) {
    const u = new SpeechSynthesisUtterance(text);
    const langTag = ACCENT_LANGS[accent] || 'en-US';
    const voice = pickVoice(accent, speaker);
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else {
      u.lang = langTag;
    }
    u.volume = 1.0;
    u.rate = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
    u.pitch = speaker === 'M' ? 0.92 : speaker === 'W' ? 1.06 : 1.0;
    return u;
  }

  window.TOEIC.speech = {
    isSupported() {
      return !!synth;
    },
    isIOS() {
      return isIOS;
    },
    getVoiceCount() {
      if (!voices.length && synth) loadVoices();
      return voices.filter((v) => /^en[-_]/i.test(v.lang) && !NOVELTY_RE.test(v.name)).length;
    },
    stop() {
      speakingToken += 1;
      clearWatchdog();
      activeUtterances = [];
      if (synth && (synth.speaking || synth.pending)) {
        synth.cancel();
      }
    },
    testSound(onStatus) {
      playTestChime();
      this.speakText('Testing audio. Welcome to TOEIC listening practice.', {
        accent: 'US',
        rate: 1.0,
        onStart: () => { if (onStatus) onStatus('started'); },
        onSilentFallback: () => { if (onStatus) onStatus('silent'); },
        onEnd: () => { if (onStatus) onStatus('ended'); }
      });
    },
    speakText(text, opts = {}) {
      unlockAudioContext();
      if (!synth) {
        if (opts.onSilentFallback) opts.onSilentFallback();
        if (opts.onEnd) opts.onEnd();
        return;
      }

      const wasBusy = synth.speaking || synth.pending;
      speakingToken += 1;
      clearWatchdog();
      activeUtterances = [];
      if (wasBusy) synth.cancel();

      const myToken = speakingToken;
      const storeSettings = window.TOEIC.store.get().settings;
      const accent = resolveAccent(opts.accent || storeSettings.accent, opts.itemAccent);
      const rate = opts.rate || storeSettings.speechRate || 1.0;

      const startNow = () => {
        if (myToken !== speakingToken) return;
        const u = buildUtterance(text, accent, rate, opts.speaker);
        activeUtterances.push(u);
        let started = false;

        watchdogTimer = setTimeout(() => {
          if (myToken === speakingToken && !started && opts.onSilentFallback) {
            opts.onSilentFallback();
          }
        }, 2000);

        u.onstart = () => {
          started = true;
          clearWatchdog();
          if (myToken === speakingToken && opts.onStart) opts.onStart();
        };
        u.onend = () => {
          started = true;
          clearWatchdog();
          activeUtterances = activeUtterances.filter((x) => x !== u);
          if (myToken === speakingToken && opts.onEnd) opts.onEnd();
        };
        u.onerror = () => {
          clearWatchdog();
          activeUtterances = activeUtterances.filter((x) => x !== u);
          if (myToken === speakingToken && opts.onEnd) opts.onEnd();
        };

        if (synth.paused) synth.resume();
        synth.speak(u);
      };

      // Only delay slightly when interrupting an active utterance (avoids iOS cancel+speak drop)
      if (wasBusy) setTimeout(startNow, 60);
      else startNow();
    },
    speakSequence(items, opts = {}) {
      unlockAudioContext();
      if (!synth || !items.length) {
        if (opts.onSilentFallback) opts.onSilentFallback();
        if (opts.onDone) opts.onDone();
        return;
      }

      const wasBusy = synth.speaking || synth.pending;
      speakingToken += 1;
      clearWatchdog();
      activeUtterances = [];
      if (wasBusy) synth.cancel();

      const myToken = speakingToken;
      const storeSettings = window.TOEIC.store.get().settings;
      const accent = resolveAccent(opts.accent || storeSettings.accent, opts.itemAccent);
      const rate = opts.rate || storeSettings.speechRate || 1.0;

      // Queue ALL utterances synchronously inside the user's tap gesture (critical for iOS PWA!)
      const enqueueAll = () => {
        if (myToken !== speakingToken) return;
        let anyStarted = false;

        watchdogTimer = setTimeout(() => {
          if (myToken === speakingToken && !anyStarted && opts.onSilentFallback) {
            opts.onSilentFallback();
          }
        }, 2200);

        if (synth.paused) synth.resume();

        items.forEach((entry, idx) => {
          const isLast = idx === items.length - 1;
          const u = buildUtterance(entry.text, accent, rate, entry.speaker);
          activeUtterances.push(u);

          u.onstart = () => {
            anyStarted = true;
            clearWatchdog();
            if (myToken === speakingToken && opts.onLine) opts.onLine(idx);
          };
          u.onend = () => {
            anyStarted = true;
            clearWatchdog();
            if (myToken !== speakingToken) return;
            if (isLast) {
              activeUtterances = [];
              if (opts.onLine) opts.onLine(-1);
              if (opts.onDone) opts.onDone();
            }
          };
          u.onerror = () => {
            clearWatchdog();
            if (myToken !== speakingToken) return;
            if (isLast) {
              activeUtterances = [];
              if (opts.onLine) opts.onLine(-1);
              if (opts.onDone) opts.onDone();
            }
          };

          synth.speak(u);
        });
      };

      if (wasBusy) setTimeout(enqueueAll, 60);
      else enqueueAll();
    }
  };
})();
