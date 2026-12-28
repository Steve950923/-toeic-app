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

  function defaultResume() {
    return {
      lastView: 'dashboard',
      vocabMode: 'flashcard',
      vocabCat: '全部',
      vocabFilter: 'all',
      vocabIndex: 0,
      vocabWordId: null,
      vocabPositions: {}, // `${cat}|${filter}` -> { index, id }
      grammarPart: 'part5',
      grammarTopic: '全部',
      p5Index: 0,
      p5Id: null,
      p5Selected: null,
      p5Positions: {}, // `${topic}` -> { index, id }
      p6Index: 0,
      p6Id: null,
      p6Answers: {},
      p6Submitted: false,
      listenPart: 'part1',
      l1Index: 0,
      l1Id: null,
      l1Selected: null,
      l2Index: 0,
      l2Id: null,
      l2Selected: null,
      l3Index: 0,
      l3Id: null,
      l3Answers: {},
      l3Submitted: false,
      l4Index: 0,
      l4Id: null,
      l4Answers: {},
      l4Submitted: false,
      rIndex: 0,
      rId: null,
      rAnswers: {},
      rSubmitted: false,
      updatedAt: 0
    };
  }

  function mergeResume(raw) {
    const base = defaultResume();
    if (!raw || typeof raw !== 'object') return base;
    return {
      ...base,
      ...raw,
      vocabPositions: raw.vocabPositions && typeof raw.vocabPositions === 'object' ? { ...raw.vocabPositions } : {},
      p5Positions: raw.p5Positions && typeof raw.p5Positions === 'object' ? { ...raw.p5Positions } : {},
      p6Answers: raw.p6Answers && typeof raw.p6Answers === 'object' ? { ...raw.p6Answers } : {},
      l3Answers: raw.l3Answers && typeof raw.l3Answers === 'object' ? { ...raw.l3Answers } : {},
      l4Answers: raw.l4Answers && typeof raw.l4Answers === 'object' ? { ...raw.l4Answers } : {},
      rAnswers: raw.rAnswers && typeof raw.rAnswers === 'object' ? { ...raw.rAnswers } : {}
    };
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
        address: '',
        checklist: [false, false, false]
      },
      vocabStatus: {}, // id -> { level: 0..3 (0=new,1=hard,2=ok,3=mastered), starred: bool, reviews: n, lastSeen: ts }
      answered: {}, // qId -> { correct: bool, count: n }
      mistakes: {}, // qId -> { id, section, label, addedAt }
      mockHistory: [], // [{ date, score990, listeningPct, readingPct, correct, total }]
      dailyLog: {}, // 'YYYY-MM-DD' -> { actions: n, vocab: n, grammar: n, listening: n, reading: n }
      activityLog: [], // [{ ts, kind, id, section, title, sub, ok, level }]
      resume: defaultResume(),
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
        dailyLog: parsed.dailyLog || {},
        activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : [],
        resume: mergeResume(parsed.resume)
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

  function pushActivity(entry) {
    if (!Array.isArray(state.activityLog)) state.activityLog = [];
    state.activityLog.unshift({ ts: Date.now(), ...entry });
    if (state.activityLog.length > 120) state.activityLog.length = 120;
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
    updateResume(patch) {
      const cur = mergeResume(state.resume);
      state.resume = {
        ...cur,
        ...patch,
        vocabPositions: patch.vocabPositions ? { ...cur.vocabPositions, ...patch.vocabPositions } : cur.vocabPositions,
        p5Positions: patch.p5Positions ? { ...cur.p5Positions, ...patch.p5Positions } : cur.p5Positions,
        updatedAt: Date.now()
      };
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
      const localResume = mergeResume(state.resume);
      const cloudResume = parsed.resume ? mergeResume(parsed.resume) : null;
      const pickedResume =
        cloudResume && (cloudResume.updatedAt || 0) >= (localResume.updatedAt || 0)
          ? cloudResume
          : localResume;
      state = {
        ...base,
        ...parsed,
        settings: { ...base.settings, ...(parsed.settings || {}) },
        regProfile: localReg,
        activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : (Array.isArray(state.activityLog) ? state.activityLog : []),
        resume: pickedResume
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {
        // ignore
      }
      // Do not trigger auto-push loop; notify UI only if needed
    },
    setVocabLevel(id, level, meta) {
      const cur = state.vocabStatus[id] || { level: 0, starred: false, reviews: 0 };
      state.vocabStatus[id] = {
        ...cur,
        level,
        reviews: (cur.reviews || 0) + 1,
        lastSeen: Date.now()
      };
      const vocabItem = (window.TOEIC && Array.isArray(window.TOEIC.VOCAB))
        ? window.TOEIC.VOCAB.find((v) => v.id === id)
        : null;
      pushActivity({
        kind: 'vocab',
        id,
        section: (meta && meta.section) || (vocabItem ? vocabItem.category : '核心單字'),
        title: (meta && meta.word) || (vocabItem ? vocabItem.word : id),
        sub: (meta && meta.meaning) || (vocabItem ? vocabItem.meaning : ''),
        level,
        ok: level >= 2
      });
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
      const now = Date.now();
      state.answered[qId] = { correct: isCorrect, count: prev.count + 1, lastSeen: now };
      if (!isCorrect && meta) {
        state.mistakes[qId] = {
          id: qId,
          section: meta.section,
          label: meta.label || qId,
          payload: meta.payload || null,
          addedAt: now
        };
      }
      const kind = meta && meta.dailyKind ? meta.dailyKind : 'grammar';
      const rawTitle = (meta && meta.payload && meta.payload.stem) || (meta && meta.label) || qId;
      pushActivity({
        kind,
        id: qId,
        section: (meta && meta.section) || kind,
        title: String(rawTitle).slice(0, 88),
        sub: '',
        ok: !!isCorrect
      });
      bumpDaily(kind);
      save();
    },
    removeMistake(qId) {
      delete state.mistakes[qId];
      save();
    },
    resetVocabProgress(ids) {
      if (!Array.isArray(ids)) return;
      ids.forEach((id) => {
        const cur = state.vocabStatus[id];
        if (!cur) return;
        if (cur.starred) {
          state.vocabStatus[id] = { level: 0, starred: true, reviews: 0, lastSeen: null };
        } else {
          delete state.vocabStatus[id];
        }
      });
      save();
    },
    resetAnswered(ids) {
      if (!Array.isArray(ids)) return;
      ids.forEach((id) => {
        delete state.answered[id];
      });
      save();
    },
    resetMockHistory() {
      state.mockHistory = [];
      save();
    },
    clearActivityLog() {
      state.activityLog = [];
      save();
    },
    addMockResult(res) {
      state.mockHistory.unshift({ ...res, date: new Date().toISOString() });
      if (state.mockHistory.length > 20) state.mockHistory.length = 20;
      pushActivity({
        kind: 'mock',
        id: `mock_${Date.now()}`,
        section: '計時模考',
        title: `預估 ${res.score990} 分（聽力 ${res.estL} / 閱讀 ${res.estR}）`,
        sub: `答對 ${res.correct} / ${res.total} 題`,
        ok: res.score990 >= 730
      });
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
        settings: { ...base.settings, ...(parsed.settings || {}) },
        activityLog: Array.isArray(parsed.activityLog) ? parsed.activityLog : [],
        resume: mergeResume(parsed.resume)
      };
      save();
    },
    resetAll() {
      state = defaultState();
      save();
    }
  };
})();
