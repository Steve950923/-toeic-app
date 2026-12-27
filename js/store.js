window.TOEIC = window.TOEIC || {};

(function () {
  const STORAGE_KEY = 'toeic_sprint_app_v1';

  function getUpcomingJan31() {
    const now = new Date();
    const year = now.getMonth() === 0 && now.getDate() <= 31 ? now.getFullYear() : now.getFullYear() + 1;
    return `${year}-01-31`;
  }

  function todayStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function defaultState() {
    return {
      settings: {
        examDate: getUpcomingJan31(),
        targetScore: 860,
        dailyGoal: 20,
        theme: 'light',
        accent: 'AUTO', // AUTO | US | UK | AU | CA
        speechRate: 1.0,
        profileName: ''
      },
      // Kept strictly local on device for privacy (never uploaded to cloud sync)
      regProfile: {
        zhName: '',
        enName: '',
        email: '',
        phone: '',
        city: '台北市',
        address: ''
      },
      vocabStatus: {}, // id -> { level: 0..3 (0=new,1=hard,2=ok,3=mastered), starred: bool, reviews: n, lastSeen: ts }
      answered: {}, // qId -> { correct: bool, count: n }
      mistakes: {}, // qId -> { id, section, label, addedAt }
      mockHistory: [], // [{ date, score990, listeningPct, readingPct, correct, total }]
      dailyLog: {}, // 'YYYY-MM-DD' -> { actions: n, vocab: n, grammar: n, listening: n, reading: n }
      streak: 0,
      lastStudyDate: null
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      const base = defaultState();
      return {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) },
        regProfile: { ...base.regProfile, ...(parsed.regProfile || {}) },
        vocabStatus: parsed.vocabStatus || {},
        answered: parsed.answered || {},
        mistakes: parsed.mistakes || {},
        mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
        dailyLog: parsed.dailyLog || {}
      };
    } catch (e) {
      return defaultState();
    }
  }

  let state = loadState();
  const listeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
    listeners.forEach((fn) => fn(state));
  }

  function bumpDaily(kind) {
    const t = todayStr();
    if (!state.dailyLog[t]) {
      state.dailyLog[t] = { actions: 0, vocab: 0, grammar: 0, listening: 0, reading: 0 };
    }
    state.dailyLog[t].actions += 1;
    if (kind && typeof state.dailyLog[t][kind] === 'number') {
      state.dailyLog[t][kind] += 1;
    }

    if (state.lastStudyDate !== t) {
      if (state.lastStudyDate) {
        const prev = new Date(state.lastStudyDate + 'T00:00:00');
        const cur = new Date(t + 'T00:00:00');
        const diffDays = Math.round((cur - prev) / 86400000);
        state.streak = diffDays === 1 ? state.streak + 1 : 1;
      } else {
        state.streak = 1;
      }
      state.lastStudyDate = t;
    }
  }

  window.TOEIC.store = {
    get() {
      return state;
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    updateSettings(patch) {
      state.settings = { ...state.settings, ...patch };
      save();
    },
    updateRegProfile(patch) {
      state.regProfile = { ...(state.regProfile || {}), ...patch };
      save();
    },
    getSyncPayload() {
      const copy = { ...state };
      delete copy.regProfile; // Keep personal registration details strictly local
      return copy;
    },
    applyCloudState(parsed) {
      if (!parsed || typeof parsed !== 'object') return;
      const base = defaultState();
      const localReg = state.regProfile || base.regProfile;
      state = {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) },
        regProfile: localReg
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        // ignore
      }
      // Do not trigger auto-push loop; notify UI only if needed
    },
    setVocabLevel(id, level) {
      const cur = state.vocabStatus[id] || { level: 0, starred: false, reviews: 0 };
      state.vocabStatus[id] = {
        ...cur,
        level,
        reviews: (cur.reviews || 0) + 1,
        lastSeen: Date.now()
      };
      bumpDaily('vocab');
      save();
    },
    toggleStarVocab(id) {
      const cur = state.vocabStatus[id] || { level: 0, starred: false, reviews: 0 };
      state.vocabStatus[id] = { ...cur, starred: !cur.starred };
      save();
      return state.vocabStatus[id].starred;
    },
    recordAnswer(qId, isCorrect, meta) {
      const prev = state.answered[qId] || { correct: false, count: 0 };
      state.answered[qId] = { correct: isCorrect, count: prev.count + 1 };
      if (!isCorrect && meta) {
        state.mistakes[qId] = {
          id: qId,
          section: meta.section,
          label: meta.label || qId,
          payload: meta.payload || null,
          addedAt: Date.now()
        };
      }
      bumpDaily(meta && meta.dailyKind ? meta.dailyKind : 'grammar');
      save();
    },
    removeMistake(qId) {
      delete state.mistakes[qId];
      save();
    },
    addMockResult(res) {
      state.mockHistory.unshift({ ...res, date: new Date().toISOString() });
      if (state.mockHistory.length > 20) state.mockHistory.length = 20;
      bumpDaily('grammar');
      save();
    },
    getTodayProgress() {
      const t = todayStr();
      const entry = state.dailyLog[t] || { actions: 0, vocab: 0, grammar: 0, listening: 0, reading: 0 };
      const goal = Math.max(5, Number(state.settings.dailyGoal) || 20);
      const pct = Math.min(100, Math.round((entry.actions / goal) * 100));
      return { ...entry, goal, pct };
    },
    getDaysRemaining() {
      const target = new Date(state.settings.examDate + 'T09:00:00');
      const now = new Date();
      const diffMs = target - now;
      return Math.max(0, Math.ceil(diffMs / 86400000));
    },
    exportJSON() {
      return JSON.stringify(state, null, 2);
    },
    importJSON(raw) {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
        throw new Error('備份格式不正確');
      }
      const base = defaultState();
      state = {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) }
      };
      save();
    },
    resetAll() {
      state = defaultState();
      save();
    }
  };
})();
