(function () {
  const T = window.TOEIC;
  const store = T.store;
  const speech = T.speech;
  const cloud = T.cloud;

  const VIEW_TITLES = {
    dashboard: 'TOEIC 1/31 衝刺總覽',
    vocab: '核心單字特訓',
    grammar: '文法填空 Part 5–6',
    listening: '多口音聽力 Part 1–4',
    reading: '商業閱讀 Part 7',
    mock: '計時模擬小考',
    history: '練習紀錄（我都練了什麼）',
    register: '多益線上報名快捷助手',
    review: '帳號、同步 & 錯題設定'
  };

  // UI Session State (ephemeral)
  const ui = {
    view: 'dashboard',
    viewHistory: [],
    openMenu: null, // null | 'vocab' | 'grammar' | 'listening' | 'reading'
    authMode: 'signin', // signin | signup
    authBusy: false,
    showCloudSetup: false,
    // Vocab
    vocabMode: 'flashcard', // flashcard | quiz | dictation | list
    vocabCat: '全部',
    vocabFilter: 'all', // all | unmastered | starred
    vocabSearch: '',
    vocabIndex: 0,
    vocabFlipped: false,
    vocabQuiz: null,
    dictationInput: '',
    dictationChecked: false,
    // Grammar
    grammarPart: 'part5', // part5 | part6
    grammarTopic: '全部',
    p5Index: 0,
    p5Selected: null,
    p6Index: 0,
    p6Answers: {},
    p6Submitted: false,
    // Listening
    listenPart: 'part1', // part1 | part2 | part3 | part4
    l1Index: 0,
    l1Selected: null,
    l2Index: 0,
    l2Selected: null,
    l3Index: 0,
    l3Answers: {},
    l3Submitted: false,
    l4Index: 0,
    l4Answers: {},
    l4Submitted: false,
    showScript: false,
    isPlayingAudio: false,
    speakingLine: -1,
    // Reading
    rIndex: 0,
    rAnswers: {},
    rSubmitted: false,
    // History
    historyTab: 'recent', // recent | vocab | grammar | listening | reading | mock
    // Mock Test
    mockActive: false,
    mockFinished: false,
    mockItems: [],
    mockAnswers: {},
    mockIndex: 0,
    mockSecondsLeft: 900,
    mockTimerId: null
  };

  let deferredInstallPrompt = null;
  let userNavigatedSinceBoot = false;
  const RESUMABLE_VIEWS = ['dashboard', 'vocab', 'grammar', 'listening', 'reading'];

  function resolveListIndex(list, savedId, savedIndex) {
    if (!Array.isArray(list) || !list.length) return 0;
    if (savedId) {
      const found = list.findIndex((it) => it && it.id === savedId);
      if (found !== -1) return found;
    }
    const idx = Number(savedIndex);
    if (!Number.isFinite(idx) || idx < 0) return 0;
    return Math.min(idx, list.length - 1);
  }

  function vocabPosKey(cat, filter) {
    return `${cat}|${filter}`;
  }

  function restoreVocabPos(cat, filter) {
    const r = store.get().resume || {};
    const posMap = r.vocabPositions || {};
    const entry = posMap[vocabPosKey(cat, filter)];
    const list = getFilteredVocab();
    if (entry) {
      ui.vocabIndex = resolveListIndex(list, entry.id, entry.index);
    } else if (cat === r.vocabCat && filter === r.vocabFilter) {
      ui.vocabIndex = resolveListIndex(list, r.vocabWordId, r.vocabIndex);
    } else {
      ui.vocabIndex = 0;
    }
  }

  function restoreP5Pos(topic) {
    const r = store.get().resume || {};
    const posMap = r.p5Positions || {};
    const entry = posMap[topic];
    const list = getFilteredP5();
    if (entry) {
      ui.p5Index = resolveListIndex(list, entry.id, entry.index);
    } else if (topic === r.grammarTopic) {
      ui.p5Index = resolveListIndex(list, r.p5Id, r.p5Index);
    } else {
      ui.p5Index = 0;
    }
  }

  function syncUiFromResume(opts = {}) {
    const r = store.get().resume || {};

    if (opts.restoreView && RESUMABLE_VIEWS.includes(r.lastView)) {
      ui.view = r.lastView;
    }

    // Vocab
    ui.vocabMode = ['flashcard', 'quiz', 'dictation', 'list'].includes(r.vocabMode) ? r.vocabMode : 'flashcard';
    ui.vocabCat = T.VOCAB_CATEGORIES.includes(r.vocabCat) ? r.vocabCat : '全部';
    ui.vocabFilter = ['all', 'unmastered', 'starred'].includes(r.vocabFilter) ? r.vocabFilter : 'all';
    ui.vocabSearch = '';
    ui.vocabFlipped = false;
    ui.vocabQuiz = null;
    ui.dictationInput = '';
    ui.dictationChecked = false;
    restoreVocabPos(ui.vocabCat, ui.vocabFilter);

    // Grammar
    ui.grammarPart = r.grammarPart === 'part6' ? 'part6' : 'part5';
    ui.grammarTopic = T.GRAMMAR_TOPICS.includes(r.grammarTopic) ? r.grammarTopic : '全部';
    restoreP5Pos(ui.grammarTopic);
    const curP5 = getFilteredP5()[ui.p5Index];
    ui.p5Selected = curP5 && r.p5Id === curP5.id && typeof r.p5Selected === 'number' ? r.p5Selected : null;

    ui.p6Index = resolveListIndex(T.GRAMMAR_PART6, r.p6Id, r.p6Index);
    const curP6 = T.GRAMMAR_PART6[ui.p6Index];
    const sameP6 = !r.p6Id || (curP6 && curP6.id === r.p6Id);
    ui.p6Answers = sameP6 && r.p6Answers ? { ...r.p6Answers } : {};
    ui.p6Submitted = sameP6 ? !!r.p6Submitted : false;

    // Listening
    ui.listenPart = ['part1', 'part2', 'part3', 'part4'].includes(r.listenPart) ? r.listenPart : 'part1';
    ui.l1Index = resolveListIndex(T.LISTENING_PART1, r.l1Id, r.l1Index);
    const curL1 = T.LISTENING_PART1[ui.l1Index];
    ui.l1Selected = (!r.l1Id || (curL1 && curL1.id === r.l1Id)) && typeof r.l1Selected === 'number' ? r.l1Selected : null;

    ui.l2Index = resolveListIndex(T.LISTENING_PART2, r.l2Id, r.l2Index);
    const curL2 = T.LISTENING_PART2[ui.l2Index];
    ui.l2Selected = (!r.l2Id || (curL2 && curL2.id === r.l2Id)) && typeof r.l2Selected === 'number' ? r.l2Selected : null;

    ui.l3Index = resolveListIndex(T.LISTENING_PART3, r.l3Id, r.l3Index);
    const curL3 = T.LISTENING_PART3[ui.l3Index];
    const sameL3 = !r.l3Id || (curL3 && curL3.id === r.l3Id);
    ui.l3Answers = sameL3 && r.l3Answers ? { ...r.l3Answers } : {};
    ui.l3Submitted = sameL3 ? !!r.l3Submitted : false;

    ui.l4Index = resolveListIndex(T.LISTENING_PART4, r.l4Id, r.l4Index);
    const curL4 = T.LISTENING_PART4[ui.l4Index];
    const sameL4 = !r.l4Id || (curL4 && curL4.id === r.l4Id);
    ui.l4Answers = sameL4 && r.l4Answers ? { ...r.l4Answers } : {};
    ui.l4Submitted = sameL4 ? !!r.l4Submitted : false;

    ui.showScript = (ui.listenPart === 'part3' && ui.l3Submitted) || (ui.listenPart === 'part4' && ui.l4Submitted);

    // Reading
    ui.rIndex = resolveListIndex(T.READING_PART7, r.rId, r.rIndex);
    const curR = T.READING_PART7[ui.rIndex];
    const sameR = !r.rId || (curR && curR.id === r.rId);
    ui.rAnswers = sameR && r.rAnswers ? { ...r.rAnswers } : {};
    ui.rSubmitted = sameR ? !!r.rSubmitted : false;
  }

  function persistResume() {
    const p6Item = T.GRAMMAR_PART6[ui.p6Index];
    const l1Item = T.LISTENING_PART1[ui.l1Index];
    const l2Item = T.LISTENING_PART2[ui.l2Index];
    const l3Item = T.LISTENING_PART3[ui.l3Index];
    const l4Item = T.LISTENING_PART4[ui.l4Index];
    const rItem = T.READING_PART7[ui.rIndex];

    const patch = {
      vocabMode: ui.vocabMode,
      vocabCat: ui.vocabCat,
      vocabFilter: ui.vocabFilter,
      grammarPart: ui.grammarPart,
      grammarTopic: ui.grammarTopic,
      p6Index: ui.p6Index,
      p6Id: p6Item ? p6Item.id : null,
      p6Answers: { ...ui.p6Answers },
      p6Submitted: ui.p6Submitted,
      listenPart: ui.listenPart,
      l1Index: ui.l1Index,
      l1Id: l1Item ? l1Item.id : null,
      l1Selected: ui.l1Selected,
      l2Index: ui.l2Index,
      l2Id: l2Item ? l2Item.id : null,
      l2Selected: ui.l2Selected,
      l3Index: ui.l3Index,
      l3Id: l3Item ? l3Item.id : null,
      l3Answers: { ...ui.l3Answers },
      l3Submitted: ui.l3Submitted,
      l4Index: ui.l4Index,
      l4Id: l4Item ? l4Item.id : null,
      l4Answers: { ...ui.l4Answers },
      l4Submitted: ui.l4Submitted,
      rIndex: ui.rIndex,
      rId: rItem ? rItem.id : null,
      rAnswers: { ...ui.rAnswers },
      rSubmitted: ui.rSubmitted
    };

    if (RESUMABLE_VIEWS.includes(ui.view)) {
      patch.lastView = ui.view;
    }

    if (!ui.vocabSearch.trim()) {
      const vList = getFilteredVocab();
      const vItem = vList[ui.vocabIndex];
      const vKey = vocabPosKey(ui.vocabCat, ui.vocabFilter);
      patch.vocabIndex = ui.vocabIndex;
      patch.vocabWordId = vItem ? vItem.id : null;
      patch.vocabPositions = { [vKey]: { index: ui.vocabIndex, id: vItem ? vItem.id : null } };
    }

    const p5List = getFilteredP5();
    const p5Item = p5List[ui.p5Index];
    patch.p5Index = ui.p5Index;
    patch.p5Id = p5Item ? p5Item.id : null;
    patch.p5Selected = ui.p5Selected;
    patch.p5Positions = { [ui.grammarTopic]: { index: ui.p5Index, id: p5Item ? p5Item.id : null } };

    store.updateResume(patch);
  }

  function countSetProgress(items, answered) {
    let totalQ = 0;
    let doneQ = 0;
    let doneSets = 0;
    items.forEach((item) => {
      const qs = item.questions || [];
      totalQ += qs.length;
      let setDone = 0;
      qs.forEach((_, qi) => {
        if (answered[`${item.id}_${qi}`]) setDone += 1;
      });
      doneQ += setDone;
      if (qs.length > 0 && setDone === qs.length) doneSets += 1;
    });
    return { doneSets, totalSets: items.length, doneQ, totalQ };
  }

  function renderSectionProgress({ label, detail, done, total, resetKey, resetLabel = '清零', canReset, size = '' }) {
    const pct = total > 0 ? Math.min(100, Math.round((done / total) * 100)) : 0;
    const isResettable = typeof canReset === 'boolean' ? canReset : done > 0;
    const cls = size === 'wide' ? 'sp-wide' : size === 'narrow' ? 'sp-narrow' : '';
    return `
      <div class="study-progress-bar ${cls}">
        <div class="sp-top">
          <span class="sp-label"><strong>${esc(label)}</strong> · ${esc(detail)}</span>
          <div class="sp-right">
            <span class="sp-pct">${pct}%</span>
            <button class="sp-reset-btn" type="button" data-reset-progress="${esc(resetKey)}" ${isResettable ? '' : 'disabled'} title="將此項目進度清零">↺ ${esc(resetLabel)}</button>
          </div>
        </div>
        <div class="progress-track sp-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>
    `;
  }

  // ---------- Helpers ----------
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    const wrap = document.getElementById('toast-container');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function accentLabel(code) {
    const map = { AUTO: '隨機多口音', US: '美音 US', UK: '英音 UK', AU: '澳音 AU', CA: '加音 CA' };
    return map[code] || code;
  }

  const SVG_ICONS = {
    sun: '<svg class="ui-ic" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
    moon: '<svg class="ui-ic" viewBox="0 0 24 24"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    cards: '<svg class="ui-ic" viewBox="0 0 24 24"><rect x="4" y="5" width="13" height="16" rx="2"/><path d="M8 3h10a2 2 0 0 1 2 2v13"/></svg>',
    pen: '<svg class="ui-ic" viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
    headphones: '<svg class="ui-ic" viewBox="0 0 24 24"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3ZM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z"/></svg>',
    doc: '<svg class="ui-ic" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    timer: '<svg class="ui-ic" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M9 2h6"/></svg>',
    bookmark: '<svg class="ui-ic" viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>'
  };

  function applyTheme() {
    const theme = store.get().settings.theme;
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#06080d' : '#f7f8fa');
    const iconSvg = theme === 'dark' ? SVG_ICONS.sun : SVG_ICONS.moon;
    const dIcon = document.getElementById('theme-icon-desktop');
    const dLabel = document.getElementById('theme-label-desktop');
    const mBtn = document.getElementById('theme-toggle-mobile');
    if (dIcon) dIcon.innerHTML = iconSvg;
    if (dLabel) dLabel.textContent = theme === 'dark' ? '切換淺色模式' : '切換深色模式';
    if (mBtn) mBtn.innerHTML = iconSvg;
  }

  function updateChrome() {
    const days = store.getDaysRemaining();
    const examDate = store.get().settings.examDate;
    const shortDate = examDate.slice(5).replace('-', '/');
    const cdText = days > 0 ? `距離 ${shortDate} 剩 ${days} 天` : `就是今天！考試加油！`;

    const sc = document.getElementById('sidebar-countdown');
    const tc = document.getElementById('topbar-countdown');
    const tt = document.getElementById('topbar-title');
    if (sc) sc.textContent = cdText;
    if (tc) tc.textContent = cdText;
    if (tt) tt.textContent = VIEW_TITLES[ui.view] || 'TOEIC 衝刺';

    const prog = store.getTodayProgress();
    const pctEl = document.getElementById('sidebar-daily-pct');
    const barEl = document.getElementById('sidebar-daily-bar');
    if (pctEl) pctEl.textContent = `${prog.pct}%`;
    if (barEl) barEl.style.width = `${prog.pct}%`;

    const mCount = Object.keys(store.get().mistakes).length;
    const badge = document.getElementById('sidebar-mistake-badge');
    if (badge) {
      badge.textContent = mCount;
      badge.classList.toggle('hidden', mCount === 0);
    }

    document.querySelectorAll('.nav-item, .bnav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === ui.view);
    });

    const backTarget = getBackTarget();
    const shortNames = {
      dashboard: '總覽', vocab: '單字', grammar: '文法',
      listening: '聽力', reading: '閱讀', mock: '模考',
      history: '紀錄', register: '報名', review: '帳號'
    };
    const backBtn = document.getElementById('topbar-back-btn');
    const backLbl = document.getElementById('topbar-back-label');
    const topLogo = document.getElementById('topbar-logo');
    const deskBack = document.getElementById('desktop-back-btn');
    const deskLbl = document.getElementById('desktop-back-label');
    if (backBtn) {
      backBtn.classList.toggle('hidden', !backTarget);
      if (backLbl && backTarget) backLbl.textContent = shortNames[backTarget] || '返回';
    }
    if (topLogo) {
      topLogo.classList.toggle('hidden', !!backTarget);
    }
    if (deskBack) {
      deskBack.classList.toggle('hidden', !backTarget);
      if (deskLbl && backTarget) deskLbl.textContent = `返回${shortNames[backTarget] || '上一頁'}`;
    }
  }

  function navigate(view, opts = {}) {
    if (!view) return;
    if (view === ui.view && !opts.force) return;
    userNavigatedSinceBoot = true;
    if (!opts.isBack && ui.view && ui.view !== view) {
      ui.viewHistory.push(ui.view);
      if (ui.viewHistory.length > 30) ui.viewHistory.shift();
      if (!opts.skipPushState && window.history && window.history.pushState) {
        try { window.history.pushState({ toeicView: view }, ''); } catch (e) {}
      }
    }
    speech.stop();
    ui.isPlayingAudio = false;
    ui.speakingLine = -1;
    ui.openMenu = null;
    ui.view = view;
    if (RESUMABLE_VIEWS.includes(view)) {
      persistResume();
    }
    updateChrome();
    render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function getBackTarget() {
    if (ui.viewHistory.length > 0) return ui.viewHistory[ui.viewHistory.length - 1];
    if (ui.view !== 'dashboard') return 'dashboard';
    return null;
  }

  function goBack(fromPopState) {
    const prev = ui.viewHistory.length > 0
      ? ui.viewHistory.pop()
      : (ui.view !== 'dashboard' ? 'dashboard' : null);
    if (!prev) return false;
    navigate(prev, { isBack: true, skipPushState: !!fromPopState });
    return true;
  }

  const TAB_ORDER = ['dashboard', 'vocab', 'grammar', 'listening', 'reading', 'mock', 'review'];

  function getNextView() {
    const idx = TAB_ORDER.indexOf(ui.view);
    if (idx === -1) return 'review';
    return TAB_ORDER[(idx + 1) % TAB_ORDER.length];
  }

  function bindSwipeBack() {
    const backInd = document.getElementById('swipe-back-indicator');
    const backLbl = document.getElementById('swipe-back-label');
    const nextInd = document.getElementById('swipe-next-indicator');
    const nextLbl = document.getElementById('swipe-next-label');
    if (!backInd || !nextInd) return;

    const shortNames = {
      dashboard: '總覽', vocab: '單字', grammar: '文法',
      listening: '聽力', reading: '閱讀', mock: '模考',
      history: '紀錄', register: '報名', review: '帳號'
    };

    let active = false;
    let locked = null; // 'right' | 'left' | 'v'
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let lastDist = 0;
    let backTarget = null;
    let nextTarget = null;

    function isInsideScrollableOrInput(el) {
      let node = el;
      while (node && node !== document.body) {
        const tag = node.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'OPTION') return true;
        if (node.scrollWidth > node.clientWidth + 6) {
          const style = window.getComputedStyle(node);
          if (style.overflowX === 'auto' || style.overflowX === 'scroll') return true;
        }
        node = node.parentElement;
      }
      return false;
    }

    function resetIndicators() {
      backInd.style.transition = 'transform 0.22s ease, opacity 0.22s ease, background 0.14s ease, color 0.14s ease';
      backInd.style.opacity = '0';
      backInd.style.transform = 'translate(-110%, -50%)';
      backInd.classList.remove('ready');

      nextInd.style.transition = 'transform 0.22s ease, opacity 0.22s ease, background 0.14s ease, color 0.14s ease';
      nextInd.style.opacity = '0';
      nextInd.style.transform = 'translate(110%, -50%)';
      nextInd.classList.remove('ready');
    }

    document.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      if (ui.openMenu) return;
      if (isInsideScrollableOrInput(e.target)) return;
      backTarget = getBackTarget();
      nextTarget = getNextView();
      const touch = e.touches[0];
      active = true;
      locked = null;
      startX = touch.clientX;
      startY = touch.clientY;
      startTime = Date.now();
      lastDist = 0;
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!active || !e.touches || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!locked) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        if (Math.abs(dx) > Math.abs(dy) * 1.35) {
          if (dx > 0 && backTarget) {
            locked = 'right';
            if (backLbl) backLbl.textContent = `返回${shortNames[backTarget] || '上頁'}`;
          } else if (dx < 0 && nextTarget) {
            locked = 'left';
            if (nextLbl) nextLbl.textContent = `${shortNames[nextTarget] || '下一頁'}`;
          } else {
            locked = 'v';
            active = false;
            return;
          }
        } else {
          locked = 'v';
          active = false;
          return;
        }
      }

      if (locked === 'right') {
        lastDist = Math.max(0, dx);
        const progress = Math.min(1, lastDist / 68);
        const shiftPx = -100 + progress * 100;
        backInd.style.transition = 'background 0.14s ease, color 0.14s ease';
        backInd.style.opacity = String(Math.min(1, progress * 1.2));
        backInd.style.transform = `translate(${shiftPx}%, -50%)`;
        backInd.classList.toggle('ready', lastDist >= 56);
      } else if (locked === 'left') {
        lastDist = Math.max(0, -dx);
        const progress = Math.min(1, lastDist / 68);
        const shiftPx = 100 - progress * 100;
        nextInd.style.transition = 'background 0.14s ease, color 0.14s ease';
        nextInd.style.opacity = String(Math.min(1, progress * 1.2));
        nextInd.style.transform = `translate(${shiftPx}%, -50%)`;
        nextInd.classList.toggle('ready', lastDist >= 56);
      }
    }, { passive: true });

    document.addEventListener('touchend', () => {
      if (!active) return;
      active = false;
      const dt = Date.now() - startTime;
      const triggered = (locked === 'right' || locked === 'left') && (lastDist >= 56 || (lastDist >= 36 && dt < 320));
      const dir = locked;
      resetIndicators();
      if (triggered) {
        if (navigator.vibrate) try { navigator.vibrate(10); } catch (e) {}
        if (dir === 'right') goBack(false);
        else if (dir === 'left' && nextTarget) navigate(nextTarget);
      }
      locked = null;
      lastDist = 0;
    }, { passive: true });

    document.addEventListener('touchcancel', () => {
      if (active) resetIndicators();
      active = false;
      locked = null;
      lastDist = 0;
    }, { passive: true });
  }

  // ---------- 1. DASHBOARD VIEW ----------
  function renderDashboard() {
    const s = store.get();
    const c = cloud.getSummary();
    const days = store.getDaysRemaining();
    const weeksLeft = Math.max(1, Math.ceil(days / 7));
    const prog = store.getTodayProgress();

    const totalVocab = T.VOCAB.length;
    const reviewedVocab = T.VOCAB.filter((v) => s.vocabStatus[v.id] && s.vocabStatus[v.id].reviews > 0).length;
    const masteredVocab = Object.values(s.vocabStatus).filter((v) => v.level === 3).length;
    const starredVocab = Object.values(s.vocabStatus).filter((v) => v.starred).length;
    const mistakeCount = Object.keys(s.mistakes).length;
    const answeredList = Object.values(s.answered);
    const totalDone = answeredList.length;
    const accuracy = totalDone
      ? Math.round((answeredList.filter((x) => x.correct).length / totalDone) * 100)
      : 0;

    const p5Done = T.GRAMMAR_PART5.filter((q) => !!s.answered[q.id]).length;
    const p6Prog = countSetProgress(T.GRAMMAR_PART6, s.answered);
    const grammarDone = p5Done + p6Prog.doneQ;
    const grammarTotal = T.GRAMMAR_PART5.length + p6Prog.totalQ;
    const grammarPct = grammarTotal ? Math.round((grammarDone / grammarTotal) * 100) : 0;

    const l1Done = T.LISTENING_PART1.filter((it) => !!s.answered[it.id]).length;
    const l2Done = T.LISTENING_PART2.filter((it) => !!s.answered[it.id]).length;
    const l3Prog = countSetProgress(T.LISTENING_PART3, s.answered);
    const l4Prog = countSetProgress(T.LISTENING_PART4, s.answered);
    const listenDone = l1Done + l2Done + l3Prog.doneQ + l4Prog.doneQ;
    const listenTotal = T.LISTENING_PART1.length + T.LISTENING_PART2.length + l3Prog.totalQ + l4Prog.totalQ;
    const listenPct = listenTotal ? Math.round((listenDone / listenTotal) * 100) : 0;

    const rProg = countSetProgress(T.READING_PART7, s.answered);
    const readingPct = rProg.totalQ ? Math.round((rProg.doneQ / rProg.totalQ) * 100) : 0;
    const vocabReviewedPct = totalVocab ? Math.round((reviewedVocab / totalVocab) * 100) : 0;
    const mockTarget = 5;
    const mockPct = Math.min(100, Math.round((s.mockHistory.length / mockTarget) * 100));

    const sprintPlan = [
      { w: 5, title: '第 1 週（基礎奠基）', desc: '每天 25 個核心單字 + Part 5 詞性與時態題，熟悉多益高頻商務字根。' },
      { w: 4, title: '第 2 週（聽力開耳）', desc: '主攻 Part 1 圖片被動句與 Part 2 間接回答陷阱，開啟「隨機多口音」適應英/澳音。' },
      { w: 3, title: '第 3 週（長篇提速）', desc: '每天練習 1–2 組 Part 3/4 對話獨白（先盲聽再看稿）+ Part 6 文意填空。' },
      { w: 2, title: '第 4 週（閱讀實戰）', desc: '集中訓練 Part 7 商務電郵、即時對話與雙篇比對，養成先看題幹再找關鍵字習慣。' },
      { w: 1, title: '考前最後 7 天（模考衝刺）', desc: '每日 1 次計時模考 + 清空「錯題本」與「星號單字」，調整作息備戰 1/31！' }
    ];

    return `
      <section class="hero-banner">
        <div class="hero-main">
          <img class="hero-crest" src="icons/icon-192.png?v=8" alt="Husky Crest" />
          <div>
            <div class="hero-kicker">TARGET ${s.settings.targetScore}+ · ${esc(s.settings.examDate)}</div>
            <h1 class="hero-title">1/31 多益衝刺</h1>
            <div class="hero-actions">
              <button class="hero-btn-light" data-jump="history">練習紀錄</button>
              <button class="hero-btn-ghost" data-jump="register">線上報名 ↗</button>
              <button class="hero-btn-ghost" data-jump="review">${c.user ? esc(s.settings.profileName || c.user.email.split('@')[0]) : '帳號同步'}</button>
            </div>
          </div>
        </div>
        <div class="countdown-box">
          <div class="cd-unit cd-clickable" data-stat-action="goal" title="點擊調整考試日期">
            <div class="cd-num">${days}</div>
            <div class="cd-lbl">倒數天數</div>
          </div>
          <div class="cd-unit cd-clickable" data-jump="vocab" title="點擊繼續上次單字進度">
            <div class="cd-num">${s.streak}</div>
            <div class="cd-lbl">連續天數</div>
          </div>
        </div>
      </section>

      <div class="grid-4" style="margin-bottom:18px">
        <div class="card stat-card stat-clickable" data-stat-action="goal" role="button" tabindex="0">
          <div class="stat-label"><span>今日目標</span><span class="stat-arrow">›</span></div>
          <div class="stat-value">${prog.actions} <span style="font-size:15px;color:var(--text-muted)">/ ${prog.goal}</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
        </div>
        <div class="card stat-card stat-clickable" data-stat-action="vocab" role="button" tabindex="0">
          <div class="stat-label"><span>單字精熟</span><span class="stat-arrow">›</span></div>
          <div class="stat-value">${masteredVocab} <span style="font-size:15px;color:var(--text-muted)">/ ${totalVocab}</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((masteredVocab / totalVocab) * 100)}%"></div></div>
        </div>
        <div class="card stat-card stat-clickable" data-stat-action="accuracy" role="button" tabindex="0">
          <div class="stat-label"><span>正確率</span><span class="stat-arrow">›</span></div>
          <div class="stat-value">${totalDone ? accuracy + '%' : '--'}</div>
          <div class="stat-sub">${totalDone} 題 · 查看練習明細</div>
        </div>
        <div class="card stat-card stat-clickable" data-stat-action="mistakes" role="button" tabindex="0">
          <div class="stat-label"><span>錯題本</span><span class="stat-arrow">›</span></div>
          <div class="stat-value" style="color:${mistakeCount ? 'var(--danger)' : 'var(--success)'}">${mistakeCount}</div>
          <div class="stat-sub">${mistakeCount ? '待複習' : '已清空'}</div>
        </div>
      </div>

      <div class="card stat-clickable" data-jump="history" role="button" tabindex="0" style="margin-bottom:18px;padding:15px 18px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
          <div>
            <div style="font-weight:800;font-size:15px;margin-bottom:4px">今日練了什麼 <span style="color:var(--text-muted);font-weight:600;font-size:13px">（共 ${prog.actions} 次）</span></div>
            <div class="daily-breakdown">
              <span>單字 ${prog.vocab || 0}</span>
              <span>· 文法 ${prog.grammar || 0}</span>
              <span>· 聽力 ${prog.listening || 0}</span>
              <span>· 閱讀 ${prog.reading || 0}</span>
            </div>
          </div>
          <span class="btn-secondary btn-sm">查看全部明細 ›</span>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:18px">
        <div class="card quick-action-card" data-jump="vocab">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.cards}</div><span class="badge badge-primary">${totalVocab} 詞</span></div>
          <div style="font-weight:800;font-size:16.5px">核心單字</div>
          <div style="font-size:12.5px;color:var(--text-muted)">閃卡 · 測驗 · 聽寫</div>
          <div class="qa-progress">
            <div class="qa-progress-meta"><span>已練 ${reviewedVocab} / ${totalVocab}</span><span>${vocabReviewedPct}%</span></div>
            <div class="progress-track sp-track"><div class="progress-fill" style="width:${vocabReviewedPct}%"></div></div>
          </div>
        </div>
        <div class="card quick-action-card" data-jump="grammar">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.pen}</div><span class="badge badge-accent">Part 5–6</span></div>
          <div style="font-weight:800;font-size:16.5px">文法填空</div>
          <div style="font-size:12.5px;color:var(--text-muted)">高頻考點 · 短文克漏字</div>
          <div class="qa-progress">
            <div class="qa-progress-meta"><span>已作答 ${grammarDone} / ${grammarTotal}</span><span>${grammarPct}%</span></div>
            <div class="progress-track sp-track"><div class="progress-fill" style="width:${grammarPct}%"></div></div>
          </div>
        </div>
        <div class="card quick-action-card" data-jump="listening">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.headphones}</div><span class="badge badge-warning">Part 1–4</span></div>
          <div style="font-weight:800;font-size:16.5px">多口音聽力</div>
          <div style="font-size:12.5px;color:var(--text-muted)">US · UK · AU · CA</div>
          <div class="qa-progress">
            <div class="qa-progress-meta"><span>已作答 ${listenDone} / ${listenTotal}</span><span>${listenPct}%</span></div>
            <div class="progress-track sp-track"><div class="progress-fill" style="width:${listenPct}%"></div></div>
          </div>
        </div>
        <div class="card quick-action-card" data-jump="reading">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.doc}</div><span class="badge badge-success">Part 7</span></div>
          <div style="font-weight:800;font-size:16.5px">商務閱讀</div>
          <div style="font-size:12.5px;color:var(--text-muted)">單篇 · 對話 · 雙篇比對</div>
          <div class="qa-progress">
            <div class="qa-progress-meta"><span>已作答 ${rProg.doneQ} / ${rProg.totalQ}</span><span>${readingPct}%</span></div>
            <div class="progress-track sp-track"><div class="progress-fill" style="width:${readingPct}%"></div></div>
          </div>
        </div>
        <div class="card quick-action-card" data-jump="mock">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.timer}</div><span class="badge badge-primary">15 min</span></div>
          <div style="font-weight:800;font-size:16.5px">計時模考</div>
          <div style="font-size:12.5px;color:var(--text-muted)">聽讀混合 · 990 落點</div>
          <div class="qa-progress">
            <div class="qa-progress-meta"><span>已完成 ${s.mockHistory.length} / ${mockTarget} 回</span><span>${mockPct}%</span></div>
            <div class="progress-track sp-track"><div class="progress-fill" style="width:${mockPct}%"></div></div>
          </div>
        </div>
        <div class="card quick-action-card" data-jump="review">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.bookmark}</div><span class="badge ${mistakeCount ? 'badge-danger' : 'badge-success'}">${mistakeCount} 題</span></div>
          <div style="font-weight:800;font-size:16.5px">錯題 &amp; 帳號</div>
          <div style="font-size:12.5px;color:var(--text-muted)">星號 ${starredVocab} 字 · 雲端同步</div>
        </div>
      </div>

      <details class="clean-details">
        <summary>
          <span>1/31 考前 5 週藍圖</span>
          <span class="badge badge-primary" style="margin-left:auto;margin-right:8px">倒數第 ${Math.min(5, weeksLeft)} 週</span>
        </summary>
        <div class="plan-list">
          ${sprintPlan.map((p) => `
            <div class="plan-row ${Math.min(5, weeksLeft) === p.w ? 'current-week' : ''}">
              <span class="badge ${Math.min(5, weeksLeft) === p.w ? 'badge-primary' : ''}">${Math.min(5, weeksLeft) === p.w ? '本週' : '規劃'}</span>
              <div>
                <div style="font-weight:800;font-size:14px">${p.title}</div>
                <div style="font-size:13px;color:var(--text-muted)">${p.desc}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </details>
    `;
  }

  // ---------- 2. VOCABULARY VIEW ----------
  function getFilteredVocab() {
    const vs = store.get().vocabStatus;
    const q = ui.vocabSearch.trim().toLowerCase();
    return T.VOCAB.filter((item) => {
      if (ui.vocabCat !== '全部' && item.category !== ui.vocabCat) return false;
      const st = vs[item.id] || { level: 0, starred: false };
      if (ui.vocabFilter === 'unmastered' && st.level === 3) return false;
      if (ui.vocabFilter === 'starred' && !st.starred) return false;
      if (q && !item.word.toLowerCase().includes(q) && !item.meaning.includes(q)) return false;
      return true;
    });
  }

  function buildVocabQuiz(list) {
    if (!list.length) return null;
    const target = list[Math.floor(Math.random() * list.length)];
    const distractors = shuffle(T.VOCAB.filter((v) => v.id !== target.id)).slice(0, 3);
    const options = shuffle([target, ...distractors]);
    return {
      target,
      options,
      answerIdx: options.findIndex((o) => o.id === target.id),
      selected: null
    };
  }

  function renderVocab() {
    const list = getFilteredVocab();
    if (ui.vocabIndex >= list.length) ui.vocabIndex = 0;
    const vs = store.get().vocabStatus;
    const modeNames = { flashcard: '閃卡', quiz: '測驗', dictation: '聽寫', list: '總表' };
    const filterTag = ui.vocabFilter === 'starred' ? ' · 收藏' : ui.vocabFilter === 'unmastered' ? ' · 未精熟' : '';
    const menuLabel = `${modeNames[ui.vocabMode]} · ${ui.vocabCat}${filterTag} ▾`;
    const menuBtn = `<button class="card-menu-pill" type="button" data-toggle-menu="vocab">${esc(menuLabel)}</button>`;

    const catList = ui.vocabCat === '全部' ? T.VOCAB : T.VOCAB.filter((v) => v.category === ui.vocabCat);
    const reviewedInList = list.filter((v) => vs[v.id] && vs[v.id].reviews > 0).length;
    const masteredInCat = catList.filter((v) => vs[v.id] && vs[v.id].level === 3).length;
    const reviewedInCat = catList.filter((v) => vs[v.id] && vs[v.id].reviews > 0).length;
    const vTitle = ui.vocabCat === '全部' ? `${modeNames[ui.vocabMode]}進度` : `${modeNames[ui.vocabMode]}（${ui.vocabCat}）`;
    const vSize = ui.vocabMode === 'flashcard' ? 'narrow' : ui.vocabMode === 'list' ? 'wide' : '';

    let vDone = 0;
    let vTotal = list.length;
    let vDetail = '';
    let vCanReset = false;

    if (ui.vocabFilter === 'unmastered') {
      vDone = masteredInCat;
      vTotal = catList.length;
      vDetail = `已精熟 ${masteredInCat} / ${catList.length} 字`;
      vCanReset = reviewedInCat > 0 || ui.vocabIndex > 0;
    } else if (ui.vocabMode === 'flashcard' || ui.vocabMode === 'dictation') {
      vDone = list.length ? Math.min(list.length, Math.max(reviewedInList, ui.vocabIndex)) : 0;
      vTotal = list.length;
      vDetail = `${vDone} / ${vTotal} 字（已練 ${reviewedInList}）`;
      vCanReset = vDone > 0 || ui.vocabIndex > 0;
    } else {
      vDone = reviewedInList;
      vTotal = list.length;
      vDetail = `已練習 ${reviewedInList} / ${vTotal} 字`;
      vCanReset = reviewedInList > 0 || ui.vocabIndex > 0;
    }

    const progressHtml = renderSectionProgress({
      label: vTitle,
      detail: vDetail,
      done: vDone,
      total: vTotal,
      resetKey: 'vocab',
      canReset: vCanReset,
      size: vSize
    });

    const menuSheet = ui.openMenu === 'vocab' ? `
      <div class="study-menu-backdrop" data-close-menu="1">
        <div class="study-menu-sheet" data-stop-menu="1">
          <div class="sheet-head">
            <span>單字模式與篩選 (${list.length} 字)</span>
            <button class="btn-ghost btn-sm" type="button" data-close-menu="1">完成</button>
          </div>
          <div>
            <div class="sheet-sec-title">練習模式</div>
            <div class="filter-bar" style="margin-bottom:0">
              <button class="chip ${ui.vocabMode === 'flashcard' ? 'active' : ''}" data-vmode="flashcard">閃卡</button>
              <button class="chip ${ui.vocabMode === 'quiz' ? 'active' : ''}" data-vmode="quiz">四選一測驗</button>
              <button class="chip ${ui.vocabMode === 'dictation' ? 'active' : ''}" data-vmode="dictation">聽音拼字</button>
              <button class="chip ${ui.vocabMode === 'list' ? 'active' : ''}" data-vmode="list">單字總表</button>
            </div>
          </div>
          <div>
            <div class="sheet-sec-title">狀態篩選</div>
            <div class="filter-bar" style="margin-bottom:0">
              <button class="chip ${ui.vocabFilter === 'all' ? 'active' : ''}" data-vfil="all">全部</button>
              <button class="chip ${ui.vocabFilter === 'unmastered' ? 'active' : ''}" data-vfil="unmastered">未精熟</button>
              <button class="chip ${ui.vocabFilter === 'starred' ? 'active' : ''}" data-vfil="starred">★ 星號收藏</button>
            </div>
          </div>
          <div>
            <div class="sheet-sec-title">商務情境主題</div>
            <div class="filter-bar" style="margin-bottom:0">
              ${T.VOCAB_CATEGORIES.map((c) => `<button class="chip ${ui.vocabCat === c ? 'active' : ''}" data-vcat="${esc(c)}">${esc(c)}</button>`).join('')}
            </div>
          </div>
          <div>
            <div class="sheet-sec-title">關鍵字搜尋</div>
            <input class="input full-width" id="vocab-search" placeholder="搜尋英文單字或中文..." value="${esc(ui.vocabSearch)}" />
          </div>
          ${(ui.vocabMode === 'flashcard' || ui.vocabMode === 'dictation') && ui.vocabIndex > 0 ? `
            <button class="btn-ghost btn-sm" type="button" id="vocab-jump-first">↺ 回到第 1 字（目前第 ${ui.vocabIndex + 1} 字）</button>
          ` : ''}
        </div>
      </div>
    ` : '';

    let bodyHtml = '';
    if (!list.length) {
      bodyHtml = `<div class="card question-card" style="text-align:center;padding:40px 20px">
        <div style="display:flex;justify-content:flex-start;margin-bottom:20px">${menuBtn}</div>
        <div style="font-weight:800;font-size:17px;margin-bottom:12px">目前篩選沒有符合的單字</div>
        <button class="btn-primary" id="vocab-reset-filter">重設篩選</button>
      </div>`;
    } else if (ui.vocabMode === 'flashcard') {
      const item = list[ui.vocabIndex];
      const st = vs[item.id] || { level: 0, starred: false };

      bodyHtml = `
        <div class="flashcard-stage">
          <div class="flashcard ${ui.vocabFlipped ? 'flipped' : ''}" id="fc-card">
            <div class="fc-face fc-front">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                ${menuBtn}
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="font-size:12.5px;color:var(--text-muted);font-weight:700">${ui.vocabIndex + 1} / ${list.length}</span>
                  <button class="icon-btn" style="width:34px;height:34px" data-star-vocab="${item.id}" title="收藏">${st.starred ? '★' : '☆'}</button>
                </div>
              </div>
              <div style="padding:10px 0">
                <div class="fc-word">${esc(item.word)}</div>
                <div class="fc-phonetic">${esc(item.pos)} &nbsp; ${esc(item.ipa)}</div>
                <div style="text-align:center">
                  <button class="btn-secondary btn-sm" data-speak="${esc(item.word)}">▶ 聽發音</button>
                </div>
              </div>
              <div style="text-align:center;font-size:12.5px;color:var(--text-muted)">點擊翻面</div>
            </div>

            <div class="fc-face fc-back">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                ${menuBtn}
                <button class="icon-btn" style="width:34px;height:34px" data-star-vocab="${item.id}" title="收藏">${st.starred ? '★' : '☆'}</button>
              </div>
              <div>
                <div style="text-align:center;font-size:18px;font-weight:800;color:var(--text-muted)">${esc(item.word)}</div>
                <div class="fc-meaning">${esc(item.meaning)}</div>
                <div style="text-align:center;font-size:14.5px;color:var(--text-muted);margin-bottom:14px">
                  <strong>${esc(item.collocation)}</strong>
                </div>
                <div class="fc-example">
                  <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
                    <span>${esc(item.example)}</span>
                    <button class="btn-ghost btn-sm" style="flex-shrink:0" data-speak="${esc(item.example)}" title="朗讀例句">聽</button>
                  </div>
                  <div class="fc-example-zh">${esc(item.exampleZh)}</div>
                </div>
              </div>
              <div style="text-align:center;font-size:12px;color:var(--text-muted)">${ui.vocabIndex + 1} / ${list.length}</div>
            </div>
          </div>
        </div>

        <div class="srs-row" style="margin-top:0;margin-bottom:10px">
          <button class="btn-danger" data-srs="1">不熟</button>
          <button class="btn-warning" data-srs="2">普通</button>
          <button class="btn-success" data-srs="3">精熟</button>
        </div>

        <div class="fc-controls">
          <button class="btn-ghost btn-sm" id="fc-prev">← 上一字</button>
          <button class="btn-secondary btn-sm" id="fc-flip">翻面</button>
          <button class="btn-ghost btn-sm" id="fc-next">下一字 →</button>
        </div>
        <div class="kbd-hint">Space 翻面 · ← / → 換字 · R 發音</div>
      `;
    } else if (ui.vocabMode === 'quiz') {
      if (!ui.vocabQuiz) ui.vocabQuiz = buildVocabQuiz(list);
      const q = ui.vocabQuiz;
      const done = q.selected !== null;
      bodyHtml = `
        <div class="card question-card">
          <div class="q-meta">
            ${menuBtn}
            <button class="btn-secondary btn-sm" data-speak="${esc(q.target.word)}">▶ 發音</button>
          </div>
          <div style="text-align:center;margin:16px 0 26px">
            <div style="font-size:clamp(40px,11vw,54px);font-weight:900;line-height:1.1;letter-spacing:-0.025em">${esc(q.target.word)}</div>
            <div style="color:var(--text-muted);font-size:16.5px;margin-top:6px">${esc(q.target.pos)} ${esc(q.target.ipa)}</div>
          </div>
          <div class="options-list">
            ${q.options.map((opt, idx) => {
              let cls = '';
              if (done) {
                if (idx === q.answerIdx) cls = 'correct';
                else if (idx === q.selected) cls = 'wrong';
              }
              return `<button class="option-btn ${cls}" data-vq-opt="${idx}" ${done ? 'disabled' : ''}>
                <span class="opt-key">${'ABCD'[idx]}</span>
                <span>${esc(opt.meaning)}</span>
              </button>`;
            }).join('')}
          </div>
          ${done ? `
            <div class="explain-box">
              <div class="explain-title">${q.selected === q.answerIdx ? '答對了' : '正解：' + 'ABCD'[q.answerIdx]}</div>
              <div style="font-size:16.5px;font-weight:600">${esc(q.target.example)}</div>
              <div style="color:var(--text-muted);font-size:13.5px;margin-top:3px">${esc(q.target.exampleZh)}</div>
              <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn-primary" id="vq-next">下一題 →</button>
                <button class="btn-ghost btn-sm" data-speak="${esc(q.target.example)}">聽例句</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    } else if (ui.vocabMode === 'dictation') {
      const item = list[ui.vocabIndex];
      const isRight = ui.dictationChecked && ui.dictationInput.trim().toLowerCase() === item.word.toLowerCase();
      bodyHtml = `
        <div class="card question-card">
          <div class="q-meta">
            ${menuBtn}
            <span class="badge">${ui.vocabIndex + 1} / ${list.length}</span>
          </div>
          <div style="text-align:center;padding:18px 0 22px">
            <button class="btn-primary" data-speak="${esc(item.word)}" style="font-size:17px;padding:13px 28px">▶ 播放單字</button>
            <div style="margin-top:16px;font-size:24px;font-weight:900">${esc(item.meaning)} <span style="color:var(--text-muted);font-size:15px;font-weight:600">(${esc(item.pos)})</span></div>
            <div style="font-size:14.5px;color:var(--text-muted);margin-top:6px">${item.word[0].toUpperCase()} · ${item.word.length} 字母</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <input class="input" id="dictation-input" style="flex:1;min-width:200px;font-size:19px;font-weight:700" placeholder="輸入英文單字..." value="${esc(ui.dictationInput)}" autocomplete="off" autocapitalize="none" spellcheck="false" />
            <button class="btn-primary" id="dictation-check">檢查</button>
            <button class="btn-ghost" id="dictation-next">下一字 →</button>
          </div>
          ${ui.dictationChecked ? `
            <div class="explain-box" style="border-left-color:${isRight ? 'var(--success)' : 'var(--danger)'}">
              <div class="explain-title">${isRight ? '拼字正確' : '正確：' + esc(item.word)}</div>
              <div style="font-size:16.5px;font-weight:600">${esc(item.example)}</div>
              <div style="color:var(--text-muted);font-size:13.5px;margin-top:2px">${esc(item.exampleZh)}</div>
            </div>
          ` : ''}
        </div>
      `;
    } else {
      bodyHtml = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px">
          ${menuBtn}
          <span class="badge">${list.length} 字</span>
        </div>
        <div class="vocab-list-grid">
          ${list.map((item) => {
            const st = vs[item.id] || { level: 0, starred: false };
            return `
              <div class="vocab-mini">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <div>
                    <strong style="font-size:21px">${esc(item.word)}</strong>
                    <span style="font-size:13px;color:var(--text-muted);margin-left:4px">${esc(item.pos)}</span>
                  </div>
                  <div style="display:flex;gap:4px">
                    <button class="btn-ghost btn-sm" style="padding:4px 9px;min-height:30px" data-speak="${esc(item.word)}">聽</button>
                    <button class="icon-btn" style="width:30px;height:30px" data-star-vocab="${item.id}">${st.starred ? '★' : '☆'}</button>
                  </div>
                </div>
                <div style="color:var(--primary);font-weight:700;font-size:16px">${esc(item.meaning)}</div>
                <div style="font-size:14px;color:var(--text-muted)">${esc(item.example)}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `${progressHtml}${bodyHtml}${menuSheet}`;
  }

  // ---------- 3. GRAMMAR VIEW (Part 5 & Part 6) ----------
  function getFilteredP5() {
    if (ui.grammarTopic === '全部') return T.GRAMMAR_PART5;
    return T.GRAMMAR_PART5.filter((q) => q.topic === ui.grammarTopic);
  }

  function renderGrammar() {
    const gLabel = ui.grammarPart === 'part5'
      ? `Part 5 · ${ui.grammarTopic} ▾`
      : `Part 6 · 第 ${ui.p6Index + 1} 篇 ▾`;
    const gMenuBtn = `<button class="card-menu-pill" type="button" data-toggle-menu="grammar">${esc(gLabel)}</button>`;
    const gMenuSheet = ui.openMenu === 'grammar' ? `
      <div class="study-menu-backdrop" data-close-menu="1">
        <div class="study-menu-sheet" data-stop-menu="1">
          <div class="sheet-head">
            <span>文法題型與考點</span>
            <button class="btn-ghost btn-sm" type="button" data-close-menu="1">完成</button>
          </div>
          <div>
            <div class="sheet-sec-title">題型</div>
            <div class="filter-bar" style="margin-bottom:0">
              <button class="chip ${ui.grammarPart === 'part5' ? 'active' : ''}" data-gpart="part5">Part 5 單句 (${T.GRAMMAR_PART5.length})</button>
              <button class="chip ${ui.grammarPart === 'part6' ? 'active' : ''}" data-gpart="part6">Part 6 短文 (${T.GRAMMAR_PART6.length})</button>
            </div>
          </div>
          ${ui.grammarPart === 'part5' ? `
            <div>
              <div class="sheet-sec-title">高頻考點</div>
              <div class="filter-bar" style="margin-bottom:0">
                ${T.GRAMMAR_TOPICS.map((tp) => `<button class="chip ${ui.grammarTopic === tp ? 'active' : ''}" data-gtopic="${esc(tp)}">${esc(tp)}</button>`).join('')}
              </div>
            </div>
            ${ui.p5Index > 0 ? `<button class="btn-ghost btn-sm" type="button" id="p5-jump-first">↺ 回到第 1 題（目前第 ${ui.p5Index + 1} 題）</button>` : ''}
          ` : `
            <div>
              <div class="sheet-sec-title">選擇文章</div>
              <div class="filter-bar" style="margin-bottom:0">
                ${T.GRAMMAR_PART6.map((item, idx) => `<button class="chip ${ui.p6Index === idx ? 'active' : ''}" data-p6-idx="${idx}">第 ${idx + 1} 篇：${esc(item.title)}</button>`).join('')}
              </div>
            </div>
          `}
        </div>
      </div>
    ` : '';

    if (ui.grammarPart === 'part5') {
      const list = getFilteredP5();
      if (ui.p5Index >= list.length) ui.p5Index = 0;
      const q = list[ui.p5Index];
      const answered = ui.p5Selected !== null;
      const answeredMap = store.get().answered;
      const p5DoneCount = list.filter((it) => !!answeredMap[it.id]).length;
      const p5ProgressHtml = renderSectionProgress({
        label: ui.grammarTopic === '全部' ? 'Part 5 進度' : `Part 5（${ui.grammarTopic}）`,
        detail: `已作答 ${p5DoneCount} / ${list.length} 題`,
        done: p5DoneCount,
        total: list.length,
        resetKey: 'grammar_p5',
        canReset: p5DoneCount > 0 || ui.p5Index > 0 || ui.p5Selected !== null
      });
      const stemHtml = esc(q.stem).replace(
        '_______',
        `<span class="blank-slot">${answered ? esc(q.options[q.answer]) : '______'}</span>`
      );

      return `
        ${p5ProgressHtml}
        <div class="card question-card">
          <div class="q-meta">
            ${gMenuBtn}
            <div style="display:flex;align-items:center;gap:8px">
              <span style="font-size:12.5px;color:var(--text-muted);font-weight:700">${ui.p5Index + 1} / ${list.length}</span>
              <button class="btn-ghost btn-sm" data-speak="${esc(q.stem.replace('_______', q.options[q.answer]))}">聽句</button>
            </div>
          </div>

          <p class="q-stem">${stemHtml}</p>

          <div class="options-list">
            ${q.options.map((opt, idx) => {
              let cls = '';
              if (answered) {
                if (idx === q.answer) cls = 'correct';
                else if (idx === ui.p5Selected) cls = 'wrong';
              }
              return `<button class="option-btn ${cls}" data-p5-opt="${idx}" ${answered ? 'disabled' : ''}>
                <span class="opt-key">${'ABCD'[idx]}</span>
                <span>${esc(opt)}</span>
              </button>`;
            }).join('')}
          </div>

          ${answered ? `
            <div class="explain-box">
              <div class="explain-title">
                ${ui.p5Selected === q.answer ? '答對了' : '答錯（已收入錯題本）'}
                <span class="badge badge-primary">${esc(q.rule)}</span>
              </div>
              <div style="margin-bottom:6px">${esc(q.explanation)}</div>
              <div style="color:var(--text-muted);font-size:13.5px">${esc(q.translation)}</div>
            </div>
          ` : ''}

          <div style="display:flex;justify-content:space-between;margin-top:18px;gap:10px">
            <button class="btn-ghost" id="p5-prev">← 上一題</button>
            <button class="btn-primary" id="p5-next">下一題 →</button>
          </div>
        </div>
        ${gMenuSheet}
      `;
    }

    // Part 6
    const p6 = T.GRAMMAR_PART6[ui.p6Index];
    const p6Prog = countSetProgress(T.GRAMMAR_PART6, store.get().answered);
    const p6ProgressHtml = renderSectionProgress({
      label: 'Part 6 短文進度',
      detail: `已完成 ${p6Prog.doneSets} / ${p6Prog.totalSets} 篇（${p6Prog.doneQ}/${p6Prog.totalQ} 題）`,
      done: p6Prog.doneQ,
      total: p6Prog.totalQ,
      resetKey: 'grammar_p6',
      canReset: p6Prog.doneQ > 0 || ui.p6Index > 0 || Object.keys(ui.p6Answers).length > 0 || ui.p6Submitted,
      size: 'wide'
    });
    return `
      ${p6ProgressHtml}
      <div class="reading-layout">
        <div class="doc-card">
          <div class="doc-header">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">
              ${gMenuBtn}
              <span class="doc-type">${esc(p6.docType)}</span>
            </div>
            <div class="doc-title">${esc(p6.title)}</div>
            <div class="doc-meta-grid">
              ${Object.entries(p6.meta).map(([k, v]) => `<span class="doc-meta-key">${esc(k)}:</span><span>${esc(v)}</span>`).join('')}
            </div>
          </div>
          <div class="doc-body">
            ${p6.paragraphs.map((para) => {
              const html = esc(para).replace(/\[(\d+)\]/g, (_, n) => `<span class="blank-slot">[${n}]</span>`);
              return `<p>${html}</p>`;
            }).join('')}
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:14px">
          ${p6.questions.map((q, qi) => {
            const picked = ui.p6Answers[qi];
            return `
              <div class="card card-compact">
                <div class="q-stem-sm">空格 [${q.blank}]</div>
                <div class="options-list">
                  ${q.options.map((opt, oi) => {
                    let cls = '';
                    if (ui.p6Submitted) {
                      if (oi === q.answer) cls = 'correct';
                      else if (picked === oi) cls = 'wrong';
                    } else if (picked === oi) {
                      cls = 'selected';
                    }
                    return `<button class="option-btn ${cls}" data-p6-q="${qi}" data-p6-o="${oi}" ${ui.p6Submitted ? 'disabled' : ''}>
                      <span class="opt-key">${'ABCD'[oi]}</span>
                      <span>${esc(opt)}</span>
                    </button>`;
                  }).join('')}
                </div>
                ${ui.p6Submitted ? `<div class="explain-box" style="margin-top:10px;padding:11px 13px;font-size:13.5px"><strong>詳解：</strong>${esc(q.explanation)}</div>` : ''}
              </div>
            `;
          }).join('')}
          <div style="display:flex;gap:10px">
            ${!ui.p6Submitted
              ? `<button class="btn-primary full-width" id="p6-submit">對答案</button>`
              : `<button class="btn-secondary full-width" id="p6-reset">重新作答</button>`}
          </div>
        </div>
      </div>
      ${gMenuSheet}
    `;
  }

  // ---------- 4. LISTENING VIEW (Part 1-4) ----------
  function renderAudioControls(itemAccent, playLabel) {
    return `
      <div class="audio-focus-box">
        <div class="audio-play-row">
          <button class="btn-primary" id="listen-play" style="padding:11px 24px;font-size:16px">${ui.isPlayingAudio ? '⏹ 停止' : '▶ ' + playLabel}</button>
          <div class="wave-bars ${ui.isPlayingAudio ? 'playing' : ''}" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          <button class="btn-ghost btn-sm" id="toggle-script">${ui.showScript ? '隱藏稿' : '聽力稿'}</button>
        </div>
        ${!speech.isSupported() ? '<div style="font-size:12.5px;color:var(--danger)">此瀏覽器不支援語音朗讀，請點「聽力稿」練習。</div>' : ''}
      </div>
    `;
  }

  function renderListening() {
    const settings = store.get().settings;
    const partNames = { part1: 'Part 1', part2: 'Part 2', part3: 'Part 3', part4: 'Part 4' };
    const lLabel = `${partNames[ui.listenPart]} · ${settings.accent === 'AUTO' ? '多口音' : settings.accent} · ${settings.speechRate}x ▾`;
    const lMenuBtn = `<button class="card-menu-pill" type="button" data-toggle-menu="listening">${esc(lLabel)}</button>`;
    const lMenuSheet = ui.openMenu === 'listening' ? `
      <div class="study-menu-backdrop" data-close-menu="1">
        <div class="study-menu-sheet" data-stop-menu="1">
          <div class="sheet-head">
            <span>聽力題型與語音設定</span>
            <button class="btn-ghost btn-sm" type="button" data-close-menu="1">完成</button>
          </div>
          <div>
            <div class="sheet-sec-title">聽力題型</div>
            <div class="filter-bar" style="margin-bottom:0">
              <button class="chip ${ui.listenPart === 'part1' ? 'active' : ''}" data-lpart="part1">Part 1 照片 (${T.LISTENING_PART1.length})</button>
              <button class="chip ${ui.listenPart === 'part2' ? 'active' : ''}" data-lpart="part2">Part 2 應答 (${T.LISTENING_PART2.length})</button>
              <button class="chip ${ui.listenPart === 'part3' ? 'active' : ''}" data-lpart="part3">Part 3 對話 (${T.LISTENING_PART3.length})</button>
              <button class="chip ${ui.listenPart === 'part4' ? 'active' : ''}" data-lpart="part4">Part 4 獨白 (${T.LISTENING_PART4.length})</button>
            </div>
          </div>
          ${(ui.listenPart === 'part3' || ui.listenPart === 'part4') ? `
            <div>
              <div class="sheet-sec-title">選擇題組</div>
              <div class="filter-bar" style="margin-bottom:0">
                ${(ui.listenPart === 'part3' ? T.LISTENING_PART3 : T.LISTENING_PART4).map((it, i) => `
                  <button class="chip ${(ui.listenPart === 'part3' ? ui.l3Index : ui.l4Index) === i ? 'active' : ''}" data-l34-idx="${i}">${esc(it.title)}</button>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <div class="grid-2" style="gap:10px">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:800;color:var(--text-muted)">
              口音
              <select class="select" id="accent-select">
                <option value="AUTO" ${settings.accent === 'AUTO' ? 'selected' : ''}>自動多口音</option>
                <option value="US" ${settings.accent === 'US' ? 'selected' : ''}>美式 US</option>
                <option value="UK" ${settings.accent === 'UK' ? 'selected' : ''}>英式 UK</option>
                <option value="AU" ${settings.accent === 'AU' ? 'selected' : ''}>澳式 AU</option>
                <option value="CA" ${settings.accent === 'CA' ? 'selected' : ''}>加式 CA</option>
              </select>
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:12px;font-weight:800;color:var(--text-muted)">
              語速
              <select class="select" id="rate-select">
                ${[0.8, 0.9, 1.0, 1.15, 1.25].map((r) => `<option value="${r}" ${Number(settings.speechRate) === r ? 'selected' : ''}>${r}x</option>`).join('')}
              </select>
            </label>
          </div>
          <button class="btn-secondary btn-sm" id="test-sound-btn">測試手機聲音</button>
          ${(ui.listenPart === 'part1' && ui.l1Index > 0) || (ui.listenPart === 'part2' && ui.l2Index > 0) ? `
            <button class="btn-ghost btn-sm" type="button" id="listen-jump-first">↺ 回到第 1 題（目前第 ${(ui.listenPart === 'part1' ? ui.l1Index : ui.l2Index) + 1} 題）</button>
          ` : ''}
        </div>
      </div>
    ` : '';

    let body = '';
    const answeredMap = store.get().answered;

    if (ui.listenPart === 'part1') {
      const list = T.LISTENING_PART1;
      const item = list[ui.l1Index];
      const answered = ui.l1Selected !== null;
      const reveal = answered || ui.showScript;
      const l1Done = list.filter((it) => !!answeredMap[it.id]).length;
      const l1ProgHtml = renderSectionProgress({
        label: 'Part 1 照片進度',
        detail: `已作答 ${l1Done} / ${list.length} 題`,
        done: l1Done,
        total: list.length,
        resetKey: 'listening_p1',
        canReset: l1Done > 0 || ui.l1Index > 0 || ui.l1Selected !== null
      });

      body = `
        ${l1ProgHtml}
        <div class="card question-card">
          <div class="q-meta">
            ${lMenuBtn}
            <span style="font-size:12.5px;color:var(--text-muted);font-weight:700">${ui.l1Index + 1} / ${list.length}</span>
          </div>
          <div class="scene-frame">${T.SCENES[item.scene] || ''}</div>
          ${renderAudioControls(item.accent, '播放 A–D')}
          <div class="options-list">
            ${item.options.map((opt, idx) => {
              let cls = '';
              if (answered) {
                if (idx === item.answer) cls = 'correct';
                else if (idx === ui.l1Selected) cls = 'wrong';
              }
              return `<button class="option-btn ${cls}" data-l1-opt="${idx}" ${answered ? 'disabled' : ''}>
                <span class="opt-key">${'ABCD'[idx]}</span>
                <div>
                  <div>${reveal ? esc(opt) : `選項 (${'ABCD'[idx]})`}</div>
                  ${reveal ? `<div style="font-size:13.5px;color:var(--text-muted);font-weight:500">${esc(item.optionsZh[idx])}</div>` : ''}
                </div>
              </button>`;
            }).join('')}
          </div>
          ${answered ? `
            <div class="explain-box">
              <div class="explain-title">${ui.l1Selected === item.answer ? '答對了' : '正解：(' + 'ABCD'[item.answer] + ')'}</div>
              <div>${esc(item.explanation)}</div>
            </div>
          ` : ''}
          <div style="display:flex;justify-content:space-between;margin-top:16px">
            <button class="btn-ghost" id="l1-prev">← 上一題</button>
            <button class="btn-primary" id="l1-next">下一題 →</button>
          </div>
        </div>
      `;
    } else if (ui.listenPart === 'part2') {
      const list = T.LISTENING_PART2;
      const item = list[ui.l2Index];
      const answered = ui.l2Selected !== null;
      const reveal = answered || ui.showScript;
      const l2Done = list.filter((it) => !!answeredMap[it.id]).length;
      const l2ProgHtml = renderSectionProgress({
        label: 'Part 2 應答進度',
        detail: `已作答 ${l2Done} / ${list.length} 題`,
        done: l2Done,
        total: list.length,
        resetKey: 'listening_p2',
        canReset: l2Done > 0 || ui.l2Index > 0 || ui.l2Selected !== null
      });

      body = `
        ${l2ProgHtml}
        <div class="card question-card">
          <div class="q-meta">
            ${lMenuBtn}
            <span style="font-size:12.5px;color:var(--text-muted);font-weight:700">${ui.l2Index + 1} / ${list.length}</span>
          </div>
          ${renderAudioControls(item.accent, '播放題目與回應')}
          ${reveal ? `
            <div style="padding:14px 16px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:14px">
              <div style="font-weight:800;font-size:19.5px;line-height:1.5">${esc(item.question)}</div>
              <div style="font-size:14px;color:var(--text-muted);margin-top:4px">${esc(item.questionZh)}</div>
            </div>
          ` : ''}
          <div class="options-list">
            ${item.options.map((opt, idx) => {
              let cls = '';
              if (answered) {
                if (idx === item.answer) cls = 'correct';
                else if (idx === ui.l2Selected) cls = 'wrong';
              }
              return `<button class="option-btn ${cls}" data-l2-opt="${idx}" ${answered ? 'disabled' : ''}>
                <span class="opt-key">${'ABC'[idx]}</span>
                <div>
                  <div>${reveal ? esc(opt) : `選項 (${'ABC'[idx]})`}</div>
                  ${reveal ? `<div style="font-size:13.5px;color:var(--text-muted);font-weight:500">${esc(item.optionsZh[idx])}</div>` : ''}
                </div>
              </button>`;
            }).join('')}
          </div>
          ${answered ? `
            <div class="explain-box">
              <div class="explain-title">${ui.l2Selected === item.answer ? '答對了' : '正解：(' + 'ABC'[item.answer] + ')'}</div>
              <div>${esc(item.explanation)}</div>
            </div>
          ` : ''}
          <div style="display:flex;justify-content:space-between;margin-top:16px">
            <button class="btn-ghost" id="l2-prev">← 上一題</button>
            <button class="btn-primary" id="l2-next">下一題 →</button>
          </div>
        </div>
      `;
    } else {
      const isP3 = ui.listenPart === 'part3';
      const list = isP3 ? T.LISTENING_PART3 : T.LISTENING_PART4;
      const idx = isP3 ? ui.l3Index : ui.l4Index;
      const item = list[idx];
      const answers = isP3 ? ui.l3Answers : ui.l4Answers;
      const submitted = isP3 ? ui.l3Submitted : ui.l4Submitted;
      const l34Prog = countSetProgress(list, answeredMap);
      const l34ProgHtml = renderSectionProgress({
        label: isP3 ? 'Part 3 對話進度' : 'Part 4 獨白進度',
        detail: `已完成 ${l34Prog.doneSets} / ${l34Prog.totalSets} 組（${l34Prog.doneQ}/${l34Prog.totalQ} 題）`,
        done: l34Prog.doneQ,
        total: l34Prog.totalQ,
        resetKey: isP3 ? 'listening_p3' : 'listening_p4',
        canReset: l34Prog.doneQ > 0 || idx > 0 || Object.keys(answers).length > 0 || submitted,
        size: 'wide'
      });

      body = `
        ${l34ProgHtml}
        <div class="card" style="margin-bottom:16px">
          <div class="q-meta">
            ${lMenuBtn}
            <span style="font-size:12.5px;color:var(--text-muted);font-weight:700">${idx + 1} / ${list.length}</span>
          </div>
          ${renderAudioControls(item.accent, isP3 ? '播放對話' : '播放獨白')}
          ${ui.showScript || submitted ? `
            <div class="transcript-box">
              ${item.lines.map((ln, li) => `
                <div class="transcript-line ${ui.speakingLine === li ? 'speaking' : ''}" data-speak-line="${li}">
                  <div><span class="speaker-tag">${esc(ln.speaker === 'M' ? 'M' : ln.speaker === 'W' ? 'W' : ln.speaker)}</span>${esc(ln.text)}</div>
                  <div class="transcript-zh">${esc(ln.zh)}</div>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div style="display:flex;flex-direction:column;gap:14px">
          ${item.questions.map((q, qi) => {
            const picked = answers[qi];
            return `
              <div class="card card-compact">
                <div class="q-stem-sm">${qi + 1}. ${esc(q.stem)}</div>
                <div class="options-list">
                  ${q.options.map((opt, oi) => {
                    let cls = '';
                    if (submitted) {
                      if (oi === q.answer) cls = 'correct';
                      else if (picked === oi) cls = 'wrong';
                    } else if (picked === oi) {
                      cls = 'selected';
                    }
                    return `<button class="option-btn ${cls}" data-l34-q="${qi}" data-l34-o="${oi}" ${submitted ? 'disabled' : ''}>
                      <span class="opt-key">${'ABCD'[oi]}</span>
                      <span>${esc(opt)}</span>
                    </button>`;
                  }).join('')}
                </div>
                ${submitted ? `<div class="explain-box" style="margin-top:10px;padding:11px 13px;font-size:13.5px"><strong>解題線索：</strong>${esc(q.explanation)}</div>` : ''}
              </div>
            `;
          }).join('')}

          <div style="display:flex;gap:10px">
            ${!submitted
              ? `<button class="btn-primary full-width" id="l34-submit">對答案</button>`
              : `<button class="btn-secondary full-width" id="l34-reset">重新練習</button>`}
          </div>
        </div>
      `;
    }

    return `${body}${lMenuSheet}`;
  }

  // ---------- 5. READING VIEW (Part 7) ----------
  function renderDocument(doc, topPillHtml) {
    const pill = typeof topPillHtml === 'string' ? topPillHtml : '';
    if (doc.type === 'CHAT') {
      return `
        <div class="doc-card">
          <div class="doc-header">
            ${pill ? `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">${pill}<span class="doc-type">CHAT</span></div>` : '<div class="doc-type">CHAT</div>'}
            <div class="doc-title">${esc(doc.title)}</div>
          </div>
          <div class="doc-body">
            ${doc.messages.map((m) => `
              <div class="chat-bubble">
                <div class="chat-meta"><span>${esc(m.sender)}</span><span>${esc(m.time)}</span></div>
                <div>${esc(m.text)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }
    return `
      <div class="doc-card">
        <div class="doc-header">
          ${pill ? `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px">${pill}<span class="doc-type">${esc(doc.type)}</span></div>` : `<div class="doc-type">${esc(doc.type)}</div>`}
          <div class="doc-title">${esc(doc.title)}</div>
          ${doc.meta ? `<div class="doc-meta-grid">${Object.entries(doc.meta).map(([k, v]) => `<span class="doc-meta-key">${esc(k)}:</span><span>${esc(v)}</span>`).join('')}</div>` : ''}
        </div>
        <div class="doc-body">
          ${doc.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}
        </div>
      </div>
    `;
  }

  function renderReading() {
    const item = T.READING_PART7[ui.rIndex];
    const rProg = countSetProgress(T.READING_PART7, store.get().answered);
    const rProgHtml = renderSectionProgress({
      label: 'Part 7 閱讀進度',
      detail: `已完成 ${rProg.doneSets} / ${rProg.totalSets} 組（${rProg.doneQ}/${rProg.totalQ} 題）`,
      done: rProg.doneQ,
      total: rProg.totalQ,
      resetKey: 'reading_p7',
      canReset: rProg.doneQ > 0 || ui.rIndex > 0 || Object.keys(ui.rAnswers).length > 0 || ui.rSubmitted,
      size: 'wide'
    });
    const rMenuBtn = `<button class="card-menu-pill" type="button" data-toggle-menu="reading">Part 7 · 第 ${ui.rIndex + 1} 組 ▾</button>`;
    const rMenuSheet = ui.openMenu === 'reading' ? `
      <div class="study-menu-backdrop" data-close-menu="1">
        <div class="study-menu-sheet" data-stop-menu="1">
          <div class="sheet-head">
            <span>選擇閱讀文章組</span>
            <button class="btn-ghost btn-sm" type="button" data-close-menu="1">完成</button>
          </div>
          <div class="filter-bar" style="margin-bottom:0">
            ${T.READING_PART7.map((r, i) => `<button class="chip ${ui.rIndex === i ? 'active' : ''}" data-r-idx="${i}">第 ${i + 1} 組：${esc(r.title)}</button>`).join('')}
          </div>
        </div>
      </div>
    ` : '';

    return `
      ${rProgHtml}
      <div class="reading-layout">
        <div style="display:flex;flex-direction:column;gap:16px">
          ${item.documents.map((doc, di) => renderDocument(doc, di === 0 ? rMenuBtn : '')).join('')}
        </div>

        <div style="display:flex;flex-direction:column;gap:14px">
          ${item.questions.map((q, qi) => {
            const picked = ui.rAnswers[qi];
            return `
              <div class="card card-compact">
                <div class="q-stem-sm">${qi + 1}. ${esc(q.stem)}</div>
                <div class="options-list">
                  ${q.options.map((opt, oi) => {
                    let cls = '';
                    if (ui.rSubmitted) {
                      if (oi === q.answer) cls = 'correct';
                      else if (picked === oi) cls = 'wrong';
                    } else if (picked === oi) {
                      cls = 'selected';
                    }
                    return `<button class="option-btn ${cls}" data-r-q="${qi}" data-r-o="${oi}" ${ui.rSubmitted ? 'disabled' : ''}>
                      <span class="opt-key">${'ABCD'[oi]}</span>
                      <span>${esc(opt)}</span>
                    </button>`;
                  }).join('')}
                </div>
                ${ui.rSubmitted ? `<div class="explain-box" style="margin-top:10px;padding:11px 13px;font-size:13.5px"><strong>定位詳解：</strong>${esc(q.explanation)}</div>` : ''}
              </div>
            `;
          }).join('')}
          <div style="display:flex;gap:10px">
            ${!ui.rSubmitted
              ? `<button class="btn-primary full-width" id="r-submit">對答案</button>`
              : `<button class="btn-secondary full-width" id="r-reset">重新練習</button>`}
          </div>
        </div>
      </div>
      ${rMenuSheet}
    `;
  }

  // ---------- 6. TIMED MINI MOCK TEST ----------
  function startMockTest() {
    speech.stop();
    const l1 = shuffle(T.LISTENING_PART1).slice(0, 2).map((q) => ({
      section: 'L', part: 'Part 1', id: q.id, scene: q.scene, accent: q.accent,
      stem: '請聆聽 A–D 選項，選出最符合圖片的敘述。',
      audioLines: q.options.map((o, i) => ({ speaker: 'Announcer', text: `${'ABCD'[i]}. ${o}`, pauseMs: 550 })),
      options: q.options, answer: q.answer, explanation: q.explanation, hideOptionsUntilFinish: true
    }));
    const l2 = shuffle(T.LISTENING_PART2).slice(0, 4).map((q) => ({
      section: 'L', part: 'Part 2', id: q.id, accent: q.accent,
      stem: '請聆聽問句與 A–C 回應，選出最適當的回答。',
      audioLines: [
        { speaker: 'W', text: q.question, pauseMs: 650 },
        ...q.options.map((o, i) => ({ speaker: 'M', text: `${'ABC'[i]}. ${o}`, pauseMs: 500 }))
      ],
      options: q.options, answer: q.answer, explanation: q.explanation, hideOptionsUntilFinish: true
    }));
    const p5 = shuffle(T.GRAMMAR_PART5).slice(0, 6).map((q) => ({
      section: 'R', part: 'Part 5', id: q.id,
      stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation
    }));
    const rSet = shuffle(T.READING_PART7)[0];
    const p7 = rSet.questions.map((q, qi) => ({
      section: 'R', part: 'Part 7', id: `${rSet.id}_q${qi}`,
      docs: rSet.documents, stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation
    }));

    ui.mockItems = [...l1, ...l2, ...p5, ...p7];
    ui.mockAnswers = {};
    ui.mockIndex = 0;
    ui.mockSecondsLeft = 15 * 60;
    ui.mockActive = true;
    ui.mockFinished = false;

    clearInterval(ui.mockTimerId);
    ui.mockTimerId = setInterval(() => {
      if (ui.view !== 'mock' || !ui.mockActive) return;
      ui.mockSecondsLeft -= 1;
      const el = document.getElementById('mock-timer');
      if (el) {
        const m = String(Math.floor(Math.max(0, ui.mockSecondsLeft) / 60)).padStart(2, '0');
        const s = String(Math.max(0, ui.mockSecondsLeft) % 60).padStart(2, '0');
        el.textContent = `${m}:${s}`;
        el.classList.toggle('urgent', ui.mockSecondsLeft <= 120);
      }
      if (ui.mockSecondsLeft <= 0) finishMockTest();
    }, 1000);
    render();
  }

  function finishMockTest() {
    clearInterval(ui.mockTimerId);
    speech.stop();
    ui.isPlayingAudio = false;
    ui.mockActive = false;
    ui.mockFinished = true;

    let lCorrect = 0, lTotal = 0, rCorrect = 0, rTotal = 0;
    ui.mockItems.forEach((it, idx) => {
      const ok = ui.mockAnswers[idx] === it.answer;
      if (it.section === 'L') { lTotal += 1; if (ok) lCorrect += 1; }
      else { rTotal += 1; if (ok) rCorrect += 1; }
      if (!ok) {
        store.recordAnswer(`mock_${it.id}`, false, {
          section: it.part,
          label: `${it.part} — ${it.stem.slice(0, 42)}`,
          payload: { stem: it.stem, options: it.options, answer: it.answer, explanation: it.explanation },
          dailyKind: it.section === 'L' ? 'listening' : 'reading'
        });
      }
    });

    const lPct = lTotal ? lCorrect / lTotal : 0;
    const rPct = rTotal ? rCorrect / rTotal : 0;
    const estL = Math.round((5 + lPct * 490) / 5) * 5;
    const estR = Math.round((5 + rPct * 490) / 5) * 5;
    store.addMockResult({
      score990: estL + estR,
      estL,
      estR,
      correct: lCorrect + rCorrect,
      total: lTotal + rTotal
    });
    render();
  }

  function renderMock() {
    if (!ui.mockActive && !ui.mockFinished) {
      const hist = store.get().mockHistory;
      const mockHistProg = renderSectionProgress({
        label: '模考累積進度',
        detail: `已完成 ${hist.length} / 5 回`,
        done: Math.min(5, hist.length),
        total: 5,
        resetKey: 'mock_history',
        resetLabel: '清零紀錄',
        canReset: hist.length > 0,
        size: 'wide'
      });
      return `
        <div class="page-head compact-mobile">
          <h1 class="page-title">計時模考</h1>
        </div>

        ${mockHistProg}

        <div class="card" style="text-align:center;padding:34px 22px;margin-bottom:18px">
          <div style="font-size:13px;font-weight:800;color:var(--text-muted);letter-spacing:0.06em;margin-bottom:6px">15 MIN · PART 1 / 2 / 5 / 7</div>
          <h2 style="margin:0 0 18px;font-size:24px">15 分鐘聽讀模擬考</h2>
          <button class="btn-primary" id="mock-start" style="font-size:16px;padding:12px 30px">開始計時模考</button>
        </div>

        ${hist.length ? `
          <div class="card">
            <h3 style="margin:0 0 12px">歷史成績</h3>
            <div class="plan-list">
              ${hist.slice(0, 8).map((h) => `
                <div class="plan-row" style="justify-content:space-between;align-items:center">
                  <div>
                    <div style="font-weight:800">預估 ${h.score990} 分 <span style="font-size:12.5px;color:var(--text-muted)">(聽力 ${h.estL} / 閱讀 ${h.estR})</span></div>
                    <div style="font-size:12.5px;color:var(--text-muted)">${new Date(h.date).toLocaleString('zh-TW')} · 答對 ${h.correct}/${h.total} 題</div>
                  </div>
                  <span class="badge ${h.score990 >= 860 ? 'badge-success' : h.score990 >= 730 ? 'badge-primary' : 'badge-warning'}">${h.score990 >= 860 ? '金色水準' : h.score990 >= 730 ? '藍色水準' : '衝刺中'}</span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      `;
    }

    if (ui.mockFinished) {
      const latest = store.get().mockHistory[0];
      return `
        <div class="page-head">
          <div>
            <h1 class="page-title">🎉 模擬測驗成績單</h1>
            <p class="page-desc">檢視本次預估落點與每題解析</p>
          </div>
          <button class="btn-primary" id="mock-start">再考一回</button>
        </div>

        <div class="card stat-clickable" data-jump="history" role="button" tabindex="0" style="margin-bottom:18px;padding:15px 18px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
          <div>
            <div style="font-weight:800;font-size:15px;margin-bottom:4px">今日練了什麼 <span style="color:var(--text-muted);font-weight:600;font-size:13px">（共 ${prog.actions} 次）</span></div>
            <div class="daily-breakdown">
              <span>單字 ${prog.vocab || 0}</span>
              <span>· 文法 ${prog.grammar || 0}</span>
              <span>· 聽力 ${prog.listening || 0}</span>
              <span>· 閱讀 ${prog.reading || 0}</span>
            </div>
          </div>
          <span class="btn-secondary btn-sm">查看全部明細 ›</span>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:18px">
          <div class="card stat-card"><div class="stat-label">預估總分 (滿分 990)</div><div class="stat-value" style="color:var(--primary)">${latest.score990}</div></div>
          <div class="card stat-card"><div class="stat-label">預估聽力 / 閱讀</div><div class="stat-value">${latest.estL} / ${latest.estR}</div></div>
          <div class="card stat-card"><div class="stat-label">答對題數</div><div class="stat-value">${latest.correct} / ${latest.total}</div></div>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px">
          ${ui.mockItems.map((it, idx) => {
            const picked = ui.mockAnswers[idx];
            const ok = picked === it.answer;
            return `
              <div class="card card-compact">
                <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px">
                  <span class="badge badge-primary">第 ${idx + 1} 題 · ${it.part}</span>
                  <span class="badge ${ok ? 'badge-success' : 'badge-danger'}">${ok ? '✅ 正確' : '❌ 錯誤'}</span>
                </div>
                <div style="font-weight:700;margin-bottom:6px">${esc(it.stem)}</div>
                <div style="font-size:13.5px;margin-bottom:4px">
                  你的作答：<strong>${picked != null ? `${'ABCD'[picked]}. ${esc(it.options[picked])}` : '未作答'}</strong><br/>
                  正確答案：<strong style="color:var(--success)">${'ABCD'[it.answer]}. ${esc(it.options[it.answer])}</strong>
                </div>
                <div style="font-size:13px;color:var(--text-muted)">${esc(it.explanation)}</div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    // Active Mock Question
    const it = ui.mockItems[ui.mockIndex];
    const m = String(Math.floor(ui.mockSecondsLeft / 60)).padStart(2, '0');
    const s = String(ui.mockSecondsLeft % 60).padStart(2, '0');
    const mockAnsweredCount = Object.keys(ui.mockAnswers).length;
    const mockActiveProg = renderSectionProgress({
      label: '本回作答進度',
      detail: `已作答 ${mockAnsweredCount} / ${ui.mockItems.length} 題`,
      done: mockAnsweredCount,
      total: ui.mockItems.length,
      resetKey: 'mock_active',
      resetLabel: '清零重作',
      canReset: mockAnsweredCount > 0 || ui.mockIndex > 0,
      size: 'wide'
    });

    return `
      <div class="mock-topbar">
        <div style="display:flex;align-items:center;gap:10px">
          <span class="badge badge-primary">${it.part}</span>
          <strong>第 ${ui.mockIndex + 1} / ${ui.mockItems.length} 題</strong>
        </div>
        <div style="display:flex;align-items:center;gap:10px">
          <div class="timer-pill ${ui.mockSecondsLeft <= 120 ? 'urgent' : ''}" id="mock-timer">⏱ ${m}:${s}</div>
          <button class="btn-danger btn-sm" id="mock-submit">交卷計分</button>
        </div>
      </div>

      ${mockActiveProg}

      <div class="card question-card">
        ${it.scene ? `<div class="scene-frame">${T.SCENES[it.scene]}</div>` : ''}
        ${it.audioLines ? `
          <div class="audio-panel">
            <div class="audio-row">
              <button class="btn-primary" id="mock-play-audio">${ui.isPlayingAudio ? '⏹ 停止播放' : '▶ 播放本題聽力音檔'}</button>
              <span class="badge">${accentLabel(it.accent)}</span>
            </div>
          </div>
        ` : ''}
        ${it.docs ? `<div style="margin-bottom:16px;display:flex;flex-direction:column;gap:12px">${it.docs.map(renderDocument).join('')}</div>` : ''}

        <p class="q-stem">${esc(it.stem)}</p>

        <div class="options-list">
          ${it.options.map((opt, oi) => `
            <button class="option-btn ${ui.mockAnswers[ui.mockIndex] === oi ? 'selected' : ''}" data-mock-opt="${oi}">
              <span class="opt-key">${'ABCD'[oi]}</span>
              <span>${it.hideOptionsUntilFinish ? `選項 (${'ABCD'[oi]})` : esc(opt)}</span>
            </button>
          `).join('')}
        </div>

        <div style="display:flex;justify-content:space-between;margin-top:16px">
          <button class="btn-ghost" id="mock-prev" ${ui.mockIndex === 0 ? 'disabled' : ''}>← 上一題</button>
          <button class="btn-primary" id="mock-next">${ui.mockIndex === ui.mockItems.length - 1 ? '完成交卷' : '下一題 →'}</button>
        </div>

        <div class="q-nav-grid">
          ${ui.mockItems.map((_, idx) => `
            <button class="q-dot ${idx === ui.mockIndex ? 'current' : ''} ${ui.mockAnswers[idx] != null ? 'answered' : ''}" data-mock-jump="${idx}">${idx + 1}</button>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ---------- 6B. TOEIC ONLINE REGISTRATION SHORTCUT & AUTOFILL HELPER ----------
  function renderRegister() {
    const s = store.get();
    const c = cloud.getSummary();
    const reg = s.regProfile || {};
    const autoEmail = reg.email || (c.user && c.user.email) || '';
    const autoName = reg.zhName || s.settings.profileName || '';
    const cities = ['台北市', '新北市', '基隆市', '桃園市', '新竹市', '苗栗縣', '台中市', '彰化縣', '南投縣', '雲林縣', '嘉義市', '台南市', '高雄市', '屏東縣', '宜蘭縣', '花蓮縣', '台東縣', '澎湖縣', '金門縣'];

    return `
      <div class="page-head compact-mobile">
        <h1 class="page-title">多益線上報名</h1>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px">
          <div style="font-weight:800;font-size:16.5px">官方報名捷徑</div>
          <span class="badge badge-primary">${esc(s.settings.examDate)}</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <a class="btn-primary" href="https://www.examservice.com.tw/" target="_blank" rel="noopener noreferrer" style="text-decoration:none">
            前往多益線上報名 ↗
          </a>
          <a class="btn-secondary" href="https://www.toeic.com.tw/" target="_blank" rel="noopener noreferrer" style="text-decoration:none">
            場次與簡章 ↗
          </a>
        </div>
      </div>

      <div class="card" style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px">
          <h2 style="margin:0;font-size:16px">報名資料快貼（僅存本機）</h2>
          <button class="btn-secondary btn-sm" id="copy-all-reg">複製全部</button>
        </div>
        <div class="grid-2" style="gap:10px">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            目標場次
            <div class="copy-row">
              <input type="text" class="input" id="reg-exam-date" value="${esc(s.settings.examDate)}" readonly />
              <button class="btn-ghost btn-sm" data-copy-input="reg-exam-date">複製</button>
            </div>
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            中文姓名
            <div class="copy-row">
              <input type="text" class="input" id="reg-zh-name" value="${esc(autoName)}" placeholder="王小明" />
              <button class="btn-ghost btn-sm" data-copy-input="reg-zh-name">複製</button>
            </div>
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            護照英文名
            <div class="copy-row">
              <input type="text" class="input" id="reg-en-name" value="${esc(reg.enName || '')}" placeholder="WANG, XIAO-MING" />
              <button class="btn-ghost btn-sm" data-copy-input="reg-en-name">複製</button>
            </div>
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            Email
            <div class="copy-row">
              <input type="email" class="input" id="reg-email" value="${esc(autoEmail)}" placeholder="you@example.com" />
              <button class="btn-ghost btn-sm" data-copy-input="reg-email">複製</button>
            </div>
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            手機
            <div class="copy-row">
              <input type="tel" class="input" id="reg-phone" value="${esc(reg.phone || '')}" placeholder="09xx-xxx-xxx" />
              <button class="btn-ghost btn-sm" data-copy-input="reg-phone">複製</button>
            </div>
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            考區
            <div class="copy-row">
              <select class="select" id="reg-city">
                ${cities.map((ct) => `<option value="${ct}" ${(reg.city || '台北市') === ct ? 'selected' : ''}>${ct}</option>`).join('')}
              </select>
              <button class="btn-ghost btn-sm" data-copy-input="reg-city">複製</button>
            </div>
          </label>
        </div>
        <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700;margin-top:10px">
          成績單寄送地址
          <div class="copy-row">
            <input type="text" class="input" id="reg-address" value="${esc(reg.address || '')}" placeholder="縣市鄉鎮市區路街號樓" />
            <button class="btn-ghost btn-sm" data-copy-input="reg-address">複製</button>
          </div>
        </label>
        <div style="margin-top:12px">
          <button class="btn-primary" id="save-reg-profile">儲存本機資料</button>
        </div>
      </div>

      <details class="clean-details">
        <summary>報名前檢核清單</summary>
        <div style="display:flex;flex-direction:column;gap:8px">
          <label class="checklist-item"><input type="checkbox" style="margin-top:3px" /><span>2 吋白底證件照 JPG（531×709 px 以上）</span></label>
          <label class="checklist-item"><input type="checkbox" style="margin-top:3px" /><span>有效身分證正本（或效期內護照）</span></label>
          <label class="checklist-item"><input type="checkbox" style="margin-top:3px" /><span>英文姓名與護照拼音完全一致</span></label>
        </div>
      </details>
    `;
  }

  // ---------- 6C. PRACTICE HISTORY ("我都練了什麼") ----------
  function formatTimeShort(ts) {
    if (!ts) return '先前練習';
    const d = new Date(ts);
    if (Number.isNaN(d.getTime())) return '先前練習';
    const now = new Date();
    const sameDay =
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate();
    const hh = String(d.getHours()).padStart(2, '0');
    const mm = String(d.getMinutes()).padStart(2, '0');
    if (sameDay) return `今天 ${hh}:${mm}`;
    return `${d.getMonth() + 1}/${d.getDate()} ${hh}:${mm}`;
  }

  function renderHistory() {
    const s = store.get();
    const prog = store.getTodayProgress();
    const vs = s.vocabStatus || {};
    const ans = s.answered || {};

    // Practiced Vocab
    const practicedVocab = T.VOCAB
      .filter((v) => vs[v.id] && (vs[v.id].reviews > 0 || vs[v.id].level > 0))
      .map((v) => ({ ...v, st: vs[v.id] }))
      .sort((a, b) => (b.st.lastSeen || 0) - (a.st.lastSeen || 0));
    const vocabMastered = practicedVocab.filter((v) => v.st.level === 3).length;
    const vocabOk = practicedVocab.filter((v) => v.st.level === 2).length;
    const vocabHard = practicedVocab.filter((v) => v.st.level === 1).length;

    // Practiced Grammar
    const practicedP5 = T.GRAMMAR_PART5
      .filter((q) => !!ans[q.id])
      .map((q) => ({ ...q, rec: ans[q.id] }))
      .sort((a, b) => (b.rec.lastSeen || 0) - (a.rec.lastSeen || 0));

    const practicedP6 = T.GRAMMAR_PART6
      .map((p6, idx) => {
        const doneQs = p6.questions.filter((_, qi) => !!ans[`${p6.id}_${qi}`]);
        const rightQs = p6.questions.filter((_, qi) => ans[`${p6.id}_${qi}`] && ans[`${p6.id}_${qi}`].correct);
        const lastSeen = p6.questions.reduce((mx, _, qi) => Math.max(mx, (ans[`${p6.id}_${qi}`] && ans[`${p6.id}_${qi}`].lastSeen) || 0), 0);
        return { p6, idx, done: doneQs.length, right: rightQs.length, total: p6.questions.length, lastSeen };
      })
      .filter((x) => x.done > 0);

    // Practiced Listening
    const practicedL1 = T.LISTENING_PART1
      .map((it, idx) => ({ it, idx, rec: ans[it.id] }))
      .filter((x) => !!x.rec);
    const practicedL2 = T.LISTENING_PART2
      .map((it, idx) => ({ it, idx, rec: ans[it.id] }))
      .filter((x) => !!x.rec);
    const practicedL3 = T.LISTENING_PART3
      .map((it, idx) => {
        const done = it.questions.filter((_, qi) => !!ans[`${it.id}_${qi}`]).length;
        const right = it.questions.filter((_, qi) => ans[`${it.id}_${qi}`] && ans[`${it.id}_${qi}`].correct).length;
        return { it, idx, done, right, total: it.questions.length };
      })
      .filter((x) => x.done > 0);
    const practicedL4 = T.LISTENING_PART4
      .map((it, idx) => {
        const done = it.questions.filter((_, qi) => !!ans[`${it.id}_${qi}`]).length;
        const right = it.questions.filter((_, qi) => ans[`${it.id}_${qi}`] && ans[`${it.id}_${qi}`].correct).length;
        return { it, idx, done, right, total: it.questions.length };
      })
      .filter((x) => x.done > 0);
    const totalListenPracticed = practicedL1.length + practicedL2.length + practicedL3.length + practicedL4.length;

    // Practiced Reading
    const practicedR7 = T.READING_PART7
      .map((it, idx) => {
        const done = it.questions.filter((_, qi) => !!ans[`${it.id}_${qi}`]).length;
        const right = it.questions.filter((_, qi) => ans[`${it.id}_${qi}`] && ans[`${it.id}_${qi}`].correct).length;
        return { it, idx, done, right, total: it.questions.length };
      })
      .filter((x) => x.done > 0);

    // Overall answered stats
    const answeredEntries = Object.values(ans);
    const totalAnswered = answeredEntries.length;
    const totalCorrect = answeredEntries.filter((x) => x.correct).length;
    const accPct = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    // Daily log (latest 7 active days)
    const dailyRows = Object.entries(s.dailyLog || {})
      .filter(([, v]) => v && v.actions > 0)
      .sort((a, b) => (a[0] < b[0] ? 1 : -1))
      .slice(0, 7);
    const goal = Math.max(5, Number(s.settings.dailyGoal) || 20);

    // Build Recent Timeline (use activityLog, or synthesize from existing records if empty)
    let recentItems = Array.isArray(s.activityLog) ? s.activityLog.slice() : [];
    const usingFallbackTimeline = recentItems.length === 0;
    if (usingFallbackTimeline) {
      practicedVocab.slice(0, 25).forEach((v) => {
        recentItems.push({
          ts: v.st.lastSeen || 0,
          kind: 'vocab',
          id: v.id,
          section: v.category,
          title: v.word,
          sub: v.meaning,
          level: v.st.level,
          ok: v.st.level >= 2
        });
      });
      practicedP5.slice(0, 20).forEach((q) => {
        recentItems.push({
          ts: q.rec.lastSeen || 0,
          kind: 'grammar',
          id: q.id,
          section: `Part 5 (${q.topic})`,
          title: q.stem,
          sub: '',
          ok: q.rec.correct
        });
      });
      (s.mockHistory || []).slice(0, 5).forEach((h) => {
        recentItems.push({
          ts: new Date(h.date).getTime() || 0,
          kind: 'mock',
          id: 'mock',
          section: '計時模考',
          title: `預估 ${h.score990} 分（聽力 ${h.estL} / 閱讀 ${h.estR}）`,
          sub: `答對 ${h.correct}/${h.total} 題`,
          ok: h.score990 >= 730
        });
      });
      recentItems.sort((a, b) => (b.ts || 0) - (a.ts || 0));
    }

    const totalGrammarPracticed = practicedP5.length + practicedP6.length;
    const mockHist = s.mockHistory || [];

    const vocabLevelTag = (lv) => {
      if (lv === 3) return '<span class="badge badge-success">精熟</span>';
      if (lv === 2) return '<span class="badge badge-warning">普通</span>';
      if (lv === 1) return '<span class="badge badge-danger">不熟</span>';
      return '<span class="badge">已看過</span>';
    };

    const jumpBtnForActivity = (act) => {
      if (act.kind === 'vocab' && act.id) {
        return `<button class="btn-ghost btn-sm" data-jump-vocab-id="${esc(act.id)}">前往</button>`;
      }
      if (act.id && T.GRAMMAR_PART5.some((q) => q.id === act.id)) {
        return `<button class="btn-ghost btn-sm" data-jump-p5-id="${esc(act.id)}">前往</button>`;
      }
      const p6Idx = T.GRAMMAR_PART6.findIndex((p6) => act.id && act.id.startsWith(p6.id + '_'));
      if (p6Idx !== -1) {
        return `<button class="btn-ghost btn-sm" data-jump-p6-idx="${p6Idx}">前往</button>`;
      }
      const l1Idx = T.LISTENING_PART1.findIndex((it) => it.id === act.id);
      if (l1Idx !== -1) return `<button class="btn-ghost btn-sm" data-jump-listen="part1:${l1Idx}">前往</button>`;
      const l2Idx = T.LISTENING_PART2.findIndex((it) => it.id === act.id);
      if (l2Idx !== -1) return `<button class="btn-ghost btn-sm" data-jump-listen="part2:${l2Idx}">前往</button>`;
      const l3Idx = T.LISTENING_PART3.findIndex((it) => act.id && act.id.startsWith(it.id + '_'));
      if (l3Idx !== -1) return `<button class="btn-ghost btn-sm" data-jump-listen="part3:${l3Idx}">前往</button>`;
      const l4Idx = T.LISTENING_PART4.findIndex((it) => act.id && act.id.startsWith(it.id + '_'));
      if (l4Idx !== -1) return `<button class="btn-ghost btn-sm" data-jump-listen="part4:${l4Idx}">前往</button>`;
      const rIdx = T.READING_PART7.findIndex((it) => act.id && act.id.startsWith(it.id + '_'));
      if (rIdx !== -1) return `<button class="btn-ghost btn-sm" data-jump-r-idx="${rIdx}">前往</button>`;
      return '';
    };

    let tabBody = '';

    if (ui.historyTab === 'recent') {
      tabBody = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px">
          <div style="font-weight:800;font-size:15px">最近練習時間軸（${recentItems.length} 筆）</div>
          ${(s.activityLog && s.activityLog.length) ? '<button class="sp-reset-btn" type="button" id="clear-activity-log">↺ 清零時間軸</button>' : ''}
        </div>
        ${!recentItems.length
          ? '<div style="color:var(--text-muted);font-size:14px;padding:12px 0">還沒有練習紀錄，去刷幾張閃卡或題目就會自動出現在這裡！</div>'
          : `<div style="display:flex;flex-direction:column;gap:10px">
              ${recentItems.slice(0, 60).map((act) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <span class="badge badge-primary">${esc(act.section || act.kind)}</span>
                      ${act.kind === 'vocab'
                        ? vocabLevelTag(act.level)
                        : `<span class="badge ${act.ok ? 'badge-success' : 'badge-danger'}">${act.kind === 'mock' ? '模考完成' : (act.ok ? '答對' : '答錯')}</span>`}
                      <span class="history-time">${esc(formatTimeShort(act.ts))}</span>
                    </div>
                    <div class="history-title">${esc(act.title)}</div>
                    ${act.sub ? `<div class="history-sub">${esc(act.sub)}</div>` : ''}
                  </div>
                  <div class="history-item-actions">
                    ${jumpBtnForActivity(act)}
                  </div>
                </div>
              `).join('')}
            </div>`
        }
      `;
    } else if (ui.historyTab === 'vocab') {
      const cats = T.VOCAB_CATEGORIES.filter((c) => c !== '全部');
      tabBody = `
        <div style="font-weight:800;font-size:14.5px;margin-bottom:10px">各商務主題進度</div>
        <div class="cat-progress-grid" style="margin-bottom:16px">
          ${cats.map((cat) => {
            const items = T.VOCAB.filter((v) => v.category === cat);
            const done = items.filter((v) => vs[v.id] && vs[v.id].reviews > 0).length;
            const mast = items.filter((v) => vs[v.id] && vs[v.id].level === 3).length;
            const pct = items.length ? Math.round((done / items.length) * 100) : 0;
            return `
              <div class="cat-progress-item">
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800">
                  <span>${esc(cat)}</span>
                  <span style="color:var(--primary)">${done}/${items.length}</span>
                </div>
                <div class="progress-track sp-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                <div style="font-size:11.5px;color:var(--text-muted)">精熟 ${mast} 字</div>
              </div>
            `;
          }).join('')}
        </div>

        <div style="font-weight:800;font-size:14.5px;margin-bottom:10px">已練過的單字（${practicedVocab.length} 字 · 精熟 ${vocabMastered} / 普通 ${vocabOk} / 不熟 ${vocabHard}）</div>
        ${!practicedVocab.length
          ? '<div style="color:var(--text-muted);font-size:14px">目前還沒有練過單字。</div>'
          : `<div style="display:flex;flex-direction:column;gap:9px">
              ${practicedVocab.map((v) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <strong style="font-size:17px">${esc(v.word)}</strong>
                      <span style="font-size:12.5px;color:var(--text-muted)">${esc(v.pos)}</span>
                      ${vocabLevelTag(v.st.level)}
                      <span class="badge">${esc(v.category)}</span>
                      <span class="history-time">練過 ${v.st.reviews || 1} 次 · ${esc(formatTimeShort(v.st.lastSeen))}</span>
                    </div>
                    <div class="history-sub" style="color:var(--text);font-weight:600">${esc(v.meaning)}</div>
                  </div>
                  <div class="history-item-actions" style="flex-direction:row">
                    <button class="btn-ghost btn-sm" data-speak="${esc(v.word)}">聽</button>
                    <button class="btn-secondary btn-sm" data-jump-vocab-id="${esc(v.id)}">前往</button>
                  </div>
                </div>
              `).join('')}
            </div>`
        }
      `;
    } else if (ui.historyTab === 'grammar') {
      const topics = T.GRAMMAR_TOPICS.filter((tp) => tp !== '全部');
      tabBody = `
        <div style="font-weight:800;font-size:14.5px;margin-bottom:10px">Part 5 各考點進度</div>
        <div class="cat-progress-grid" style="margin-bottom:16px">
          ${topics.map((tp) => {
            const items = T.GRAMMAR_PART5.filter((q) => q.topic === tp);
            const done = items.filter((q) => !!ans[q.id]).length;
            const right = items.filter((q) => ans[q.id] && ans[q.id].correct).length;
            const pct = items.length ? Math.round((done / items.length) * 100) : 0;
            return `
              <div class="cat-progress-item">
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800">
                  <span>${esc(tp)}</span>
                  <span style="color:var(--primary)">${done}/${items.length}</span>
                </div>
                <div class="progress-track sp-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                <div style="font-size:11.5px;color:var(--text-muted)">答對 ${right} 題</div>
              </div>
            `;
          }).join('')}
        </div>

        <div style="font-weight:800;font-size:14.5px;margin-bottom:10px">已練過的 Part 5 單句題（${practicedP5.length} 題）</div>
        ${!practicedP5.length
          ? '<div style="color:var(--text-muted);font-size:14px;margin-bottom:14px">目前還沒有作答 Part 5 題目。</div>'
          : `<div style="display:flex;flex-direction:column;gap:9px;margin-bottom:16px">
              ${practicedP5.map((q) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <span class="badge badge-primary">${esc(q.topic)}</span>
                      <span class="badge ${q.rec.correct ? 'badge-success' : 'badge-danger'}">${q.rec.correct ? '答對' : '曾答錯'}</span>
                      <span class="history-time">作答 ${q.rec.count} 次 · ${esc(formatTimeShort(q.rec.lastSeen))}</span>
                    </div>
                    <div class="history-title">${esc(q.stem)}</div>
                    <div class="history-sub">正解：${esc(q.options[q.answer])}（${esc(q.rule)}）</div>
                  </div>
                  <div class="history-item-actions">
                    <button class="btn-secondary btn-sm" data-jump-p5-id="${esc(q.id)}">前往</button>
                  </div>
                </div>
              `).join('')}
            </div>`
        }

        <div style="font-weight:800;font-size:14.5px;margin-bottom:10px">已練過的 Part 6 短文（${practicedP6.length} / ${T.GRAMMAR_PART6.length} 篇）</div>
        ${!practicedP6.length
          ? '<div style="color:var(--text-muted);font-size:14px">目前還沒有作答 Part 6 短文。</div>'
          : `<div style="display:flex;flex-direction:column;gap:9px">
              ${practicedP6.map((x) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <span class="badge badge-accent">Part 6 · 第 ${x.idx + 1} 篇</span>
                      <span class="badge ${x.right === x.total ? 'badge-success' : 'badge-warning'}">答對 ${x.right} / ${x.total} 題</span>
                    </div>
                    <div class="history-title">${esc(x.p6.title)}</div>
                  </div>
                  <div class="history-item-actions">
                    <button class="btn-secondary btn-sm" data-jump-p6-idx="${x.idx}">前往</button>
                  </div>
                </div>
              `).join('')}
            </div>`
        }
      `;
    } else if (ui.historyTab === 'listening') {
      const l3Prog = countSetProgress(T.LISTENING_PART3, ans);
      const l4Prog = countSetProgress(T.LISTENING_PART4, ans);
      const lSummary = [
        { name: 'Part 1 照片', done: practicedL1.length, total: T.LISTENING_PART1.length },
        { name: 'Part 2 應答', done: practicedL2.length, total: T.LISTENING_PART2.length },
        { name: 'Part 3 對話', done: l3Prog.doneQ, total: l3Prog.totalQ },
        { name: 'Part 4 獨白', done: l4Prog.doneQ, total: l4Prog.totalQ }
      ];
      tabBody = `
        <div class="cat-progress-grid" style="margin-bottom:16px">
          ${lSummary.map((ls) => {
            const pct = ls.total ? Math.round((ls.done / ls.total) * 100) : 0;
            return `
              <div class="cat-progress-item">
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:800">
                  <span>${esc(ls.name)}</span>
                  <span style="color:var(--primary)">${ls.done}/${ls.total}</span>
                </div>
                <div class="progress-track sp-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join('')}
        </div>

        ${!totalListenPracticed
          ? '<div style="color:var(--text-muted);font-size:14px">目前還沒有練過聽力題目。</div>'
          : `<div style="display:flex;flex-direction:column;gap:9px">
              ${practicedL1.map((x) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <span class="badge badge-warning">Part 1 · 第 ${x.idx + 1} 題</span>
                      <span class="badge ${x.rec.correct ? 'badge-success' : 'badge-danger'}">${x.rec.correct ? '答對' : '曾答錯'}</span>
                      <span class="history-time">作答 ${x.rec.count} 次</span>
                    </div>
                    <div class="history-title">${esc(x.it.options[x.it.answer])}</div>
                    <div class="history-sub">${esc(x.it.optionsZh[x.it.answer])}</div>
                  </div>
                  <div class="history-item-actions">
                    <button class="btn-secondary btn-sm" data-jump-listen="part1:${x.idx}">前往</button>
                  </div>
                </div>
              `).join('')}
              ${practicedL2.map((x) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <span class="badge badge-warning">Part 2 · 第 ${x.idx + 1} 題</span>
                      <span class="badge ${x.rec.correct ? 'badge-success' : 'badge-danger'}">${x.rec.correct ? '答對' : '曾答錯'}</span>
                      <span class="history-time">作答 ${x.rec.count} 次</span>
                    </div>
                    <div class="history-title">${esc(x.it.question)}</div>
                    <div class="history-sub">${esc(x.it.questionZh)}</div>
                  </div>
                  <div class="history-item-actions">
                    <button class="btn-secondary btn-sm" data-jump-listen="part2:${x.idx}">前往</button>
                  </div>
                </div>
              `).join('')}
              ${practicedL3.map((x) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <span class="badge badge-warning">Part 3 · 第 ${x.idx + 1} 組</span>
                      <span class="badge ${x.right === x.total ? 'badge-success' : 'badge-primary'}">答對 ${x.right} / ${x.total} 題</span>
                    </div>
                    <div class="history-title">${esc(x.it.title)}</div>
                  </div>
                  <div class="history-item-actions">
                    <button class="btn-secondary btn-sm" data-jump-listen="part3:${x.idx}">前往</button>
                  </div>
                </div>
              `).join('')}
              ${practicedL4.map((x) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <span class="badge badge-warning">Part 4 · 第 ${x.idx + 1} 組</span>
                      <span class="badge ${x.right === x.total ? 'badge-success' : 'badge-primary'}">答對 ${x.right} / ${x.total} 題</span>
                    </div>
                    <div class="history-title">${esc(x.it.title)}</div>
                  </div>
                  <div class="history-item-actions">
                    <button class="btn-secondary btn-sm" data-jump-listen="part4:${x.idx}">前往</button>
                  </div>
                </div>
              `).join('')}
            </div>`
        }
      `;
    } else if (ui.historyTab === 'reading') {
      tabBody = `
        <div style="font-weight:800;font-size:14.5px;margin-bottom:10px">已練過的 Part 7 閱讀文章組（${practicedR7.length} / ${T.READING_PART7.length} 組）</div>
        ${!practicedR7.length
          ? '<div style="color:var(--text-muted);font-size:14px">目前還沒有練過閱讀理解題組。</div>'
          : `<div style="display:flex;flex-direction:column;gap:9px">
              ${practicedR7.map((x) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <span class="badge badge-success">Part 7 · 第 ${x.idx + 1} 組</span>
                      <span class="badge ${x.right === x.total ? 'badge-success' : 'badge-warning'}">答對 ${x.right} / ${x.total} 題</span>
                    </div>
                    <div class="history-title">${esc(x.it.title)}</div>
                    <div class="history-sub">${esc(x.it.badge || '')}</div>
                  </div>
                  <div class="history-item-actions">
                    <button class="btn-secondary btn-sm" data-jump-r-idx="${x.idx}">前往</button>
                  </div>
                </div>
              `).join('')}
            </div>`
        }
      `;
    } else {
      tabBody = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px">
          <div style="font-weight:800;font-size:14.5px">計時模擬考紀錄（${mockHist.length} 回）</div>
          <button class="btn-primary btn-sm" data-jump="mock">前往模考</button>
        </div>
        ${!mockHist.length
          ? '<div style="color:var(--text-muted);font-size:14px">尚未完成任何模擬小考。</div>'
          : `<div style="display:flex;flex-direction:column;gap:9px">
              ${mockHist.map((h) => `
                <div class="history-item">
                  <div class="history-item-main">
                    <div class="history-item-head">
                      <span class="badge ${h.score990 >= 860 ? 'badge-success' : h.score990 >= 730 ? 'badge-primary' : 'badge-warning'}">預估 ${h.score990} 分</span>
                      <span class="history-time">${new Date(h.date).toLocaleString('zh-TW')}</span>
                    </div>
                    <div class="history-title">聽力 ${h.estL} 分 · 閱讀 ${h.estR} 分</div>
                    <div class="history-sub">答對 ${h.correct} / ${h.total} 題</div>
                  </div>
                </div>
              `).join('')}
            </div>`
        }
      `;
    }

    return `
      <div class="page-head compact-mobile">
        <div>
          <h1 class="page-title">練習紀錄（我都練了什麼）</h1>
          <p class="page-desc">檢視每日練習量、各科完成明細，點「前往」可直接跳回複習</p>
        </div>
      </div>

      <div class="grid-4" style="margin-bottom:16px">
        <div class="card stat-card">
          <div class="stat-label"><span>今日總練習</span></div>
          <div class="stat-value">${prog.actions} <span style="font-size:14px;color:var(--text-muted)">/ ${prog.goal}</span></div>
          <div class="stat-sub">字 ${prog.vocab || 0} · 文 ${prog.grammar || 0} · 聽 ${prog.listening || 0} · 讀 ${prog.reading || 0}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label"><span>已練單字</span></div>
          <div class="stat-value">${practicedVocab.length} <span style="font-size:14px;color:var(--text-muted)">/ ${T.VOCAB.length}</span></div>
          <div class="stat-sub">精熟 ${vocabMastered} · 普通 ${vocabOk} · 不熟 ${vocabHard}</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label"><span>已作答題數</span></div>
          <div class="stat-value">${totalAnswered}</div>
          <div class="stat-sub">正確率 ${totalAnswered ? accPct + '%' : '--'}（對 ${totalCorrect} 題）</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label"><span>模擬考紀錄</span></div>
          <div class="stat-value">${mockHist.length} <span style="font-size:14px;color:var(--text-muted)">回</span></div>
          <div class="stat-sub">${mockHist.length ? '最新 ' + mockHist[0].score990 + ' 分' : '尚無紀錄'}</div>
        </div>
      </div>

      <details class="clean-details" style="margin-bottom:16px" ${dailyRows.length ? 'open' : ''}>
        <summary>
          <span>每日練習統計（近 ${dailyRows.length} 天）</span>
          <span class="badge badge-primary" style="margin-left:auto;margin-right:8px">連續 ${s.streak} 天</span>
        </summary>
        ${!dailyRows.length
          ? '<div style="color:var(--text-muted);font-size:14px">今天開始練習後，這裡會按日期記錄你每天練了什麼！</div>'
          : `<div style="display:flex;flex-direction:column;gap:8px">
              ${dailyRows.map(([dateKey, d]) => {
                const pct = Math.min(100, Math.round((d.actions / goal) * 100));
                return `
                  <div class="daily-row">
                    <div class="daily-row-top">
                      <span>${esc(dateKey)}</span>
                      <span style="color:var(--primary)">共 ${d.actions} 次（${pct}%）</span>
                    </div>
                    <div class="progress-track sp-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                    <div class="daily-breakdown">
                      <span>單字 ${d.vocab || 0}</span>
                      <span>· 文法 ${d.grammar || 0}</span>
                      <span>· 聽力 ${d.listening || 0}</span>
                      <span>· 閱讀 ${d.reading || 0}</span>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>`
        }
      </details>

      <div class="card">
        <div class="filter-bar" style="margin-bottom:14px">
          <button class="chip ${ui.historyTab === 'recent' ? 'active' : ''}" data-htab="recent">全部最近 (${recentItems.length})</button>
          <button class="chip ${ui.historyTab === 'vocab' ? 'active' : ''}" data-htab="vocab">單字 (${practicedVocab.length})</button>
          <button class="chip ${ui.historyTab === 'grammar' ? 'active' : ''}" data-htab="grammar">文法 (${totalGrammarPracticed})</button>
          <button class="chip ${ui.historyTab === 'listening' ? 'active' : ''}" data-htab="listening">聽力 (${totalListenPracticed})</button>
          <button class="chip ${ui.historyTab === 'reading' ? 'active' : ''}" data-htab="reading">閱讀 (${practicedR7.length})</button>
          <button class="chip ${ui.historyTab === 'mock' ? 'active' : ''}" data-htab="mock">模考 (${mockHist.length})</button>
        </div>
        ${tabBody}
      </div>
    `;
  }

  // ---------- 7. ACCOUNT, SYNC, REVIEW & SETTINGS VIEW ----------
  function renderReview() {
    const s = store.get();
    const c = cloud.getSummary();
    const mistakes = Object.values(s.mistakes).sort((a, b) => b.addedAt - a.addedAt);
    const starredWords = T.VOCAB.filter((v) => s.vocabStatus[v.id] && s.vocabStatus[v.id].starred);
    const lastSyncText = c.syncStatus.lastSyncedAt
      ? new Date(c.syncStatus.lastSyncedAt).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      : '尚未同步';

    return `
      <div class="page-head compact-mobile">
        <h1 class="page-title">帳號與錯題</h1>
      </div>

      <!-- Cloud Account & Multi-Device Auto Sync -->
      <div class="card" style="margin-bottom:16px">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px">
          <h2 style="margin:0;font-size:16.5px">雲端帳號</h2>
          <span class="badge ${c.user ? 'badge-success' : 'badge-primary'}">
            ${c.user ? '已同步' : '跨裝置同步'}
          </span>
        </div>

        ${c.user ? `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <div>
              <div style="font-weight:800;font-size:15.5px">${esc(s.settings.profileName || (c.user.user_metadata && c.user.user_metadata.display_name) || '使用者')}</div>
              <div style="font-size:13px;color:var(--text-muted)">${esc(c.user.email || '')} · ${lastSyncText}</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <button class="btn-secondary btn-sm" id="cloud-pull-btn">拉取</button>
              <button class="btn-primary btn-sm" id="cloud-push-btn">同步</button>
              <button class="btn-danger btn-sm" id="cloud-signout-btn">登出</button>
            </div>
          </div>
        ` : `
          <div class="tabs" style="margin-bottom:10px">
            <button class="tab-btn ${ui.authMode === 'signin' ? 'active' : ''}" data-auth-mode="signin">登入</button>
            <button class="tab-btn ${ui.authMode === 'signup' ? 'active' : ''}" data-auth-mode="signup">註冊新帳號</button>
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:10px">
            ${ui.authMode === 'signup' ? `<input type="text" class="input" id="auth-name" value="${esc(s.settings.profileName || '')}" placeholder="暱稱" />` : ''}
            <input type="email" class="input" id="auth-email" value="${esc((s.regProfile && s.regProfile.email) || '')}" placeholder="Email" />
            <input type="password" class="input" id="auth-password" placeholder="密碼（至少 6 碼）" />
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px">
            <button class="btn-primary" id="auth-submit-btn" ${ui.authBusy ? 'disabled' : ''}>
              ${ui.authBusy ? '處理中…' : ui.authMode === 'signup' ? '註冊並同步' : '登入'}
            </button>
            <button class="btn-secondary btn-sm" id="share-app-btn">分享給朋友</button>
          </div>
        `}
      </div>

      <div class="card" id="settings-card" style="margin-bottom:16px">
        <h2 style="margin:0 0 12px;font-size:16.5px">考試設定</h2>
        <div class="grid-2" style="gap:10px;margin-bottom:12px">
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            暱稱
            <input type="text" class="input" id="set-name" value="${esc(s.settings.profileName || '')}" placeholder="Steve" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            考試日期
            <input type="date" class="input" id="set-date" value="${esc(s.settings.examDate)}" />
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            目標分數
            <select class="select" id="set-score">
              ${[600, 730, 800, 860, 900, 950].map((sc) => `<option value="${sc}" ${Number(s.settings.targetScore) === sc ? 'selected' : ''}>${sc} 分</option>`).join('')}
            </select>
          </label>
          <label style="display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:700">
            每日題數
            <input type="number" min="5" max="200" class="input" id="set-goal" value="${s.settings.dailyGoal}" />
          </label>
        </div>
        <button class="btn-primary btn-sm" id="save-settings">儲存設定</button>
      </div>

      <div class="card" id="mistakes-card" style="margin-bottom:16px">
        <h2 style="margin:0 0 12px;font-size:16.5px">錯題本 (${mistakes.length})</h2>
        ${!mistakes.length
          ? '<div style="color:var(--text-muted);font-size:14px">目前無錯題</div>'
          : `<div style="display:flex;flex-direction:column;gap:12px">
              ${mistakes.map((m) => `
                <div style="padding:14px;border:1px solid var(--border);border-radius:12px;background:var(--surface-2)">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                    <span class="badge badge-danger">${esc(m.section)}</span>
                    <button class="btn-success btn-sm" data-clear-mistake="${esc(m.id)}">已學會</button>
                  </div>
                  ${m.payload ? `
                    <div style="font-weight:700;font-size:16.5px;margin-bottom:4px">${esc(m.payload.stem)}</div>
                    <div style="font-size:15px;color:var(--success);font-weight:700;margin-bottom:4px">正解：${'ABCD'[m.payload.answer]}. ${esc(m.payload.options[m.payload.answer])}</div>
                    <div style="font-size:13.5px;color:var(--text-muted)">${esc(m.payload.explanation)}</div>
                  ` : `<div>${esc(m.label)}</div>`}
                </div>
              `).join('')}
            </div>`
        }
      </div>

      <div class="card" style="margin-bottom:16px">
        <h2 style="margin:0 0 12px;font-size:16.5px">收藏單字 (${starredWords.length})</h2>
        ${!starredWords.length
          ? '<div style="color:var(--text-muted);font-size:14px">尚未收藏單字</div>'
          : `<div class="vocab-list-grid">
              ${starredWords.map((w) => `
                <div class="vocab-mini">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <strong style="font-size:19px">${esc(w.word)} <span style="font-size:12.5px;color:var(--text-muted)">${esc(w.pos)}</span></strong>
                    <button class="btn-ghost btn-sm" style="padding:4px 9px;min-height:30px" data-speak="${esc(w.word)}">聽</button>
                  </div>
                  <div style="color:var(--primary);font-weight:700;font-size:15px">${esc(w.meaning)}</div>
                </div>
              `).join('')}
            </div>`
        }
      </div>

      <details class="clean-details">
        <summary>手動備份與資料管理</summary>
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px">
          <button class="btn-secondary btn-sm" id="copy-sync-link">複製同步連結</button>
          <button class="btn-ghost btn-sm" id="export-file">下載 JSON</button>
          <button class="btn-ghost btn-sm" id="copy-sync">複製文字</button>
          <label class="btn-ghost btn-sm" style="cursor:pointer">匯入 JSON<input type="file" id="import-file" accept=".json" style="display:none" /></label>
        </div>
        <textarea class="textarea full-width" id="sync-textarea" rows="2" placeholder="貼上備份文字..."></textarea>
        <div style="display:flex;justify-content:space-between;margin-top:8px;gap:8px">
          <button class="btn-primary btn-sm" id="apply-sync">套用備份</button>
          <button class="btn-danger btn-sm" id="reset-all">重置紀錄</button>
        </div>
      </details>
    `;
  }

  // ---------- Listening Audio Triggers ----------
  function notifyAudioBlocked() {
    toast('🔇 沒偵測到語音輸出：請檢查手機靜音鍵是否關閉、調高音量，或在 Safari 瀏覽器開啟');
  }

  function playCurrentListening() {
    if (ui.isPlayingAudio) {
      speech.stop();
      ui.isPlayingAudio = false;
      ui.speakingLine = -1;
      render();
      return;
    }

    // Trigger speech FIRST inside user tap gesture (critical for iOS Safari / PWA!)
    if (ui.listenPart === 'part1') {
      const item = T.LISTENING_PART1[ui.l1Index];
      const seq = item.options.map((o, i) => ({ speaker: 'Announcer', text: `${'ABCD'[i]}. ${o}` }));
      speech.speakSequence(seq, {
        itemAccent: item.accent,
        onSilentFallback: notifyAudioBlocked,
        onDone: () => { ui.isPlayingAudio = false; render(); }
      });
    } else if (ui.listenPart === 'part2') {
      const item = T.LISTENING_PART2[ui.l2Index];
      const seq = [
        { speaker: 'W', text: item.question },
        ...item.options.map((o, i) => ({ speaker: 'M', text: `${'ABC'[i]}. ${o}` }))
      ];
      speech.speakSequence(seq, {
        itemAccent: item.accent,
        onSilentFallback: notifyAudioBlocked,
        onDone: () => { ui.isPlayingAudio = false; render(); }
      });
    } else {
      const item = ui.listenPart === 'part3' ? T.LISTENING_PART3[ui.l3Index] : T.LISTENING_PART4[ui.l4Index];
      speech.speakSequence(
        item.lines.map((ln) => ({ speaker: ln.speaker, text: ln.text })),
        {
          itemAccent: item.accent,
          onSilentFallback: notifyAudioBlocked,
          onLine: (lineIdx) => {
            ui.speakingLine = lineIdx;
            document.querySelectorAll('.transcript-line').forEach((el) => {
              el.classList.toggle('speaking', Number(el.dataset.speakLine) === lineIdx);
            });
          },
          onDone: () => { ui.isPlayingAudio = false; ui.speakingLine = -1; render(); }
        }
      );
    }

    ui.isPlayingAudio = true;
    render();
  }

  // ---------- Main Render & Event Delegation ----------
  function render() {
    const container = document.getElementById('view-container');
    if (!container) return;

    switch (ui.view) {
      case 'dashboard': container.innerHTML = renderDashboard(); break;
      case 'vocab': container.innerHTML = renderVocab(); break;
      case 'grammar': container.innerHTML = renderGrammar(); break;
      case 'listening': container.innerHTML = renderListening(); break;
      case 'reading': container.innerHTML = renderReading(); break;
      case 'mock': container.innerHTML = renderMock(); break;
      case 'history': container.innerHTML = renderHistory(); break;
      case 'register': container.innerHTML = renderRegister(); break;
      case 'review': container.innerHTML = renderReview(); break;
    }
    updateChrome();
  }

  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const t = e.target;

      // Navigation & Back button
      if (t.closest('#topbar-back-btn') || t.closest('#desktop-back-btn')) { goBack(false); return; }

      // Version D in-card dropdown sheet controls
      const togMenu = t.closest('[data-toggle-menu]');
      if (togMenu) {
        e.stopPropagation();
        const key = togMenu.dataset.toggleMenu;
        ui.openMenu = ui.openMenu === key ? null : key;
        render();
        return;
      }
      if (t.closest('button[data-close-menu]') || (t.closest('[data-close-menu]') && !t.closest('[data-stop-menu]'))) {
        ui.openMenu = null;
        render();
        return;
      }

      const navBtn = t.closest('[data-view]');
      if (navBtn) { navigate(navBtn.dataset.view); return; }

      const jumpBtn = t.closest('[data-jump]');
      if (jumpBtn) { navigate(jumpBtn.dataset.jump); return; }

      const statAct = t.closest('[data-stat-action]');
      if (statAct) {
        const act = statAct.dataset.statAction;
        if (act === 'goal') {
          navigate('review');
          requestAnimationFrame(() => {
            const el = document.getElementById('settings-card');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        } else if (act === 'vocab') {
          ui.vocabMode = 'flashcard';
          ui.vocabFilter = 'unmastered';
          ui.vocabCat = '全部';
          ui.vocabSearch = '';
          restoreVocabPos('全部', 'unmastered');
          ui.vocabFlipped = false;
          persistResume();
          navigate('vocab');
        } else if (act === 'accuracy') {
          navigate('history');
        } else if (act === 'mistakes') {
          navigate('review');
          requestAnimationFrame(() => {
            const el = document.getElementById('mistakes-card');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        }
        return;
      }

      // Theme toggle
      if (t.closest('#theme-toggle-desktop') || t.closest('#theme-toggle-mobile')) {
        const cur = store.get().settings.theme;
        store.updateSettings({ theme: cur === 'dark' ? 'light' : 'dark' });
        applyTheme();
        return;
      }

      // Speak button
      const speakBtn = t.closest('[data-speak]');
      if (speakBtn) {
        e.stopPropagation();
        speech.speakText(speakBtn.dataset.speak, { onSilentFallback: notifyAudioBlocked });
        return;
      }

      if (t.closest('#test-sound-btn')) {
        speech.testSound((st) => {
          if (st === 'started') toast('🔊 語音引擎運作正常！若仍聽不到請關閉手機靜音開關並調大音量');
          else if (st === 'silent') notifyAudioBlocked();
        });
        return;
      }

      // Star vocab
      const starBtn = t.closest('[data-star-vocab]');
      if (starBtn) {
        e.stopPropagation();
        const isStarred = store.toggleStarVocab(starBtn.dataset.starVocab);
        toast(isStarred ? '⭐ 已加入星號收藏' : '已取消星號收藏');
        render();
        return;
      }

      // History tab & jump-to-item controls
      const htab = t.closest('[data-htab]');
      if (htab) {
        ui.historyTab = htab.dataset.htab;
        render();
        return;
      }
      if (t.closest('#clear-activity-log')) {
        if (!confirm('確定要清零最近練習時間軸紀錄嗎？（各科累積完成進度仍會保留）')) return;
        store.clearActivityLog();
        toast('已清零最近練習時間軸');
        render();
        return;
      }
      const jumpVocab = t.closest('[data-jump-vocab-id]');
      if (jumpVocab) {
        const vid = jumpVocab.dataset.jumpVocabId;
        const idx = T.VOCAB.findIndex((v) => v.id === vid);
        if (idx !== -1) {
          ui.vocabMode = 'flashcard';
          ui.vocabCat = '全部';
          ui.vocabFilter = 'all';
          ui.vocabSearch = '';
          ui.vocabIndex = idx;
          ui.vocabFlipped = false;
          persistResume();
          navigate('vocab');
        }
        return;
      }
      const jumpP5 = t.closest('[data-jump-p5-id]');
      if (jumpP5) {
        const qid = jumpP5.dataset.jumpP5Id;
        const idx = T.GRAMMAR_PART5.findIndex((q) => q.id === qid);
        if (idx !== -1) {
          ui.grammarPart = 'part5';
          ui.grammarTopic = '全部';
          ui.p5Index = idx;
          ui.p5Selected = null;
          persistResume();
          navigate('grammar');
        }
        return;
      }
      const jumpP6 = t.closest('[data-jump-p6-idx]');
      if (jumpP6) {
        ui.grammarPart = 'part6';
        ui.p6Index = Number(jumpP6.dataset.jumpP6Idx) || 0;
        ui.p6Answers = {};
        ui.p6Submitted = false;
        persistResume();
        navigate('grammar');
        return;
      }
      const jumpListen = t.closest('[data-jump-listen]');
      if (jumpListen) {
        const [part, rawIdx] = String(jumpListen.dataset.jumpListen || '').split(':');
        const idx = Number(rawIdx) || 0;
        if (['part1', 'part2', 'part3', 'part4'].includes(part)) {
          speech.stop(); ui.isPlayingAudio = false; ui.speakingLine = -1; ui.showScript = false;
          ui.listenPart = part;
          if (part === 'part1') { ui.l1Index = idx; ui.l1Selected = null; }
          else if (part === 'part2') { ui.l2Index = idx; ui.l2Selected = null; }
          else if (part === 'part3') { ui.l3Index = idx; ui.l3Answers = {}; ui.l3Submitted = false; }
          else if (part === 'part4') { ui.l4Index = idx; ui.l4Answers = {}; ui.l4Submitted = false; }
          persistResume();
          navigate('listening');
        }
        return;
      }
      const jumpR = t.closest('[data-jump-r-idx]');
      if (jumpR) {
        ui.rIndex = Number(jumpR.dataset.jumpRIdx) || 0;
        ui.rAnswers = {};
        ui.rSubmitted = false;
        persistResume();
        navigate('reading');
        return;
      }

      // Per-section progress reset ("清零")
      const resetProgBtn = t.closest('[data-reset-progress]');
      if (resetProgBtn && !resetProgBtn.disabled) {
        const key = resetProgBtn.dataset.resetProgress;
        if (key === 'vocab') {
          const vs = store.get().vocabStatus;
          const catList = ui.vocabCat === '全部' ? T.VOCAB : T.VOCAB.filter((v) => v.category === ui.vocabCat);
          const isStarScope = ui.vocabFilter === 'starred';
          const targetList = isStarScope ? catList.filter((v) => vs[v.id] && vs[v.id].starred) : catList;
          const scopeName = isStarScope
            ? (ui.vocabCat === '全部' ? '星號收藏單字' : `「${ui.vocabCat}」星號收藏單字`)
            : (ui.vocabCat === '全部' ? '全部單字' : `「${ui.vocabCat}」`);
          if (!confirm(`確定要將${scopeName}的練習進度清零並回到第 1 字嗎？（星號收藏會保留）`)) return;
          store.resetVocabProgress(targetList.map((v) => v.id));
          ui.vocabSearch = '';
          ui.vocabIndex = 0;
          ui.vocabFlipped = false;
          ui.vocabQuiz = null;
          ui.dictationInput = '';
          ui.dictationChecked = false;
          persistResume();
          toast('已將單字進度清零');
          render();
          return;
        }
        if (key === 'grammar_p5') {
          const scopeName = ui.grammarTopic === '全部' ? 'Part 5 全部題目' : `Part 5「${ui.grammarTopic}」`;
          if (!confirm(`確定要將 ${scopeName} 的作答進度清零並回到第 1 題嗎？`)) return;
          const list = getFilteredP5();
          store.resetAnswered(list.map((q) => q.id));
          ui.p5Index = 0;
          ui.p5Selected = null;
          persistResume();
          toast('已將 Part 5 進度清零');
          render();
          return;
        }
        if (key === 'grammar_p6') {
          if (!confirm('確定要將 Part 6 全部短文作答進度清零並回到第 1 篇嗎？')) return;
          const ids = [];
          T.GRAMMAR_PART6.forEach((p6) => p6.questions.forEach((_, qi) => ids.push(`${p6.id}_${qi}`)));
          store.resetAnswered(ids);
          ui.p6Index = 0;
          ui.p6Answers = {};
          ui.p6Submitted = false;
          persistResume();
          toast('已將 Part 6 進度清零');
          render();
          return;
        }
        if (key === 'listening_p1') {
          if (!confirm('確定要將聽力 Part 1 進度清零並回到第 1 題嗎？')) return;
          speech.stop(); ui.isPlayingAudio = false; ui.showScript = false;
          store.resetAnswered(T.LISTENING_PART1.map((it) => it.id));
          ui.l1Index = 0;
          ui.l1Selected = null;
          persistResume();
          toast('已將 Part 1 進度清零');
          render();
          return;
        }
        if (key === 'listening_p2') {
          if (!confirm('確定要將聽力 Part 2 進度清零並回到第 1 題嗎？')) return;
          speech.stop(); ui.isPlayingAudio = false; ui.showScript = false;
          store.resetAnswered(T.LISTENING_PART2.map((it) => it.id));
          ui.l2Index = 0;
          ui.l2Selected = null;
          persistResume();
          toast('已將 Part 2 進度清零');
          render();
          return;
        }
        if (key === 'listening_p3') {
          if (!confirm('確定要將聽力 Part 3 全部對話進度清零並回到第 1 組嗎？')) return;
          speech.stop(); ui.isPlayingAudio = false; ui.speakingLine = -1; ui.showScript = false;
          const ids = [];
          T.LISTENING_PART3.forEach((it) => it.questions.forEach((_, qi) => ids.push(`${it.id}_${qi}`)));
          store.resetAnswered(ids);
          ui.l3Index = 0;
          ui.l3Answers = {};
          ui.l3Submitted = false;
          persistResume();
          toast('已將 Part 3 進度清零');
          render();
          return;
        }
        if (key === 'listening_p4') {
          if (!confirm('確定要將聽力 Part 4 全部獨白進度清零並回到第 1 組嗎？')) return;
          speech.stop(); ui.isPlayingAudio = false; ui.speakingLine = -1; ui.showScript = false;
          const ids = [];
          T.LISTENING_PART4.forEach((it) => it.questions.forEach((_, qi) => ids.push(`${it.id}_${qi}`)));
          store.resetAnswered(ids);
          ui.l4Index = 0;
          ui.l4Answers = {};
          ui.l4Submitted = false;
          persistResume();
          toast('已將 Part 4 進度清零');
          render();
          return;
        }
        if (key === 'reading_p7') {
          if (!confirm('確定要將閱讀 Part 7 全部組別進度清零並回到第 1 組嗎？')) return;
          const ids = [];
          T.READING_PART7.forEach((it) => it.questions.forEach((_, qi) => ids.push(`${it.id}_${qi}`)));
          store.resetAnswered(ids);
          ui.rIndex = 0;
          ui.rAnswers = {};
          ui.rSubmitted = false;
          persistResume();
          toast('已將 Part 7 進度清零');
          render();
          return;
        }
        if (key === 'mock_active') {
          if (!confirm('確定要清零本回模考的所有作答並重新計時 15 分鐘嗎？')) return;
          speech.stop(); ui.isPlayingAudio = false;
          ui.mockAnswers = {};
          ui.mockIndex = 0;
          ui.mockSecondsLeft = 15 * 60;
          toast('已清零本回模考作答並重新計時');
          render();
          return;
        }
        if (key === 'mock_history') {
          if (!confirm('確定要清零所有模擬考歷史成績紀錄嗎？')) return;
          store.resetMockHistory();
          toast('已清零模考歷史紀錄');
          render();
          return;
        }
        return;
      }

      // Vocab controls
      const vmode = t.closest('[data-vmode]');
      if (vmode) {
        ui.vocabMode = vmode.dataset.vmode;
        ui.vocabFlipped = false;
        ui.vocabQuiz = null;
        ui.dictationChecked = false;
        ui.dictationInput = '';
        ui.openMenu = null;
        persistResume();
        render();
        return;
      }
      const vcat = t.closest('[data-vcat]');
      if (vcat) {
        ui.vocabCat = vcat.dataset.vcat;
        ui.vocabSearch = '';
        restoreVocabPos(ui.vocabCat, ui.vocabFilter);
        ui.vocabFlipped = false;
        ui.vocabQuiz = null;
        ui.dictationChecked = false;
        ui.dictationInput = '';
        ui.openMenu = null;
        persistResume();
        render();
        return;
      }
      const vfil = t.closest('[data-vfil]');
      if (vfil) {
        ui.vocabFilter = vfil.dataset.vfil;
        ui.vocabSearch = '';
        restoreVocabPos(ui.vocabCat, ui.vocabFilter);
        ui.vocabFlipped = false;
        ui.vocabQuiz = null;
        ui.dictationChecked = false;
        ui.dictationInput = '';
        ui.openMenu = null;
        persistResume();
        render();
        return;
      }
      if (t.closest('#vocab-reset-filter')) {
        ui.vocabCat = '全部';
        ui.vocabFilter = 'all';
        ui.vocabSearch = '';
        restoreVocabPos('全部', 'all');
        ui.vocabFlipped = false;
        persistResume();
        render();
        return;
      }
      if (t.closest('#vocab-jump-first')) {
        ui.vocabIndex = 0;
        ui.vocabFlipped = false;
        ui.dictationInput = '';
        ui.dictationChecked = false;
        ui.openMenu = null;
        persistResume();
        toast('已回到第 1 字');
        render();
        return;
      }

      if (t.closest('#fc-card') || t.closest('#fc-flip')) { ui.vocabFlipped = !ui.vocabFlipped; render(); return; }
      if (t.closest('#fc-prev')) {
        const len = getFilteredVocab().length;
        ui.vocabIndex = (ui.vocabIndex - 1 + len) % len;
        ui.vocabFlipped = false;
        persistResume();
        render();
        return;
      }
      if (t.closest('#fc-next')) {
        const len = getFilteredVocab().length;
        ui.vocabIndex = (ui.vocabIndex + 1) % len;
        ui.vocabFlipped = false;
        persistResume();
        render();
        return;
      }
      const srsBtn = t.closest('[data-srs]');
      if (srsBtn) {
        const list = getFilteredVocab();
        const item = list[ui.vocabIndex];
        if (item) {
          const level = Number(srsBtn.dataset.srs);
          store.setVocabLevel(item.id, level);
          const listAfter = getFilteredVocab();
          if (!listAfter.length) {
            ui.vocabIndex = 0;
          } else if (ui.vocabFilter === 'unmastered' && level === 3) {
            ui.vocabIndex = ui.vocabIndex % listAfter.length;
          } else {
            ui.vocabIndex = (ui.vocabIndex + 1) % listAfter.length;
          }
          ui.vocabFlipped = false;
          persistResume();
          render();
        }
        return;
      }

      const vqOpt = t.closest('[data-vq-opt]');
      if (vqOpt && ui.vocabQuiz && ui.vocabQuiz.selected === null) {
        const pick = Number(vqOpt.dataset.vqOpt);
        ui.vocabQuiz.selected = pick;
        const ok = pick === ui.vocabQuiz.answerIdx;
        store.setVocabLevel(ui.vocabQuiz.target.id, ok ? 3 : 1);
        render();
        return;
      }
      if (t.closest('#vq-next')) { ui.vocabQuiz = buildVocabQuiz(getFilteredVocab()); render(); return; }

      if (t.closest('#dictation-check')) {
        const inp = document.getElementById('dictation-input');
        ui.dictationInput = inp ? inp.value : '';
        ui.dictationChecked = true;
        const item = getFilteredVocab()[ui.vocabIndex];
        if (item) {
          const ok = ui.dictationInput.trim().toLowerCase() === item.word.toLowerCase();
          store.setVocabLevel(item.id, ok ? 3 : 1);
        }
        render();
        return;
      }
      if (t.closest('#dictation-next')) {
        const len = getFilteredVocab().length;
        ui.vocabIndex = (ui.vocabIndex + 1) % len;
        ui.dictationInput = '';
        ui.dictationChecked = false;
        persistResume();
        render();
        return;
      }

      // Grammar controls
      const gpart = t.closest('[data-gpart]');
      if (gpart) { ui.grammarPart = gpart.dataset.gpart; ui.openMenu = null; persistResume(); render(); return; }
      const gtopic = t.closest('[data-gtopic]');
      if (gtopic) {
        ui.grammarTopic = gtopic.dataset.gtopic;
        restoreP5Pos(ui.grammarTopic);
        const curP5 = getFilteredP5()[ui.p5Index];
        const r = store.get().resume || {};
        ui.p5Selected = curP5 && r.p5Id === curP5.id && typeof r.p5Selected === 'number' ? r.p5Selected : null;
        ui.openMenu = null;
        persistResume();
        render();
        return;
      }
      if (t.closest('#p5-jump-first')) {
        ui.p5Index = 0;
        ui.p5Selected = null;
        ui.openMenu = null;
        persistResume();
        toast('已回到第 1 題');
        render();
        return;
      }
      const p5Opt = t.closest('[data-p5-opt]');
      if (p5Opt && ui.p5Selected === null) {
        const list = getFilteredP5();
        const q = list[ui.p5Index];
        const pick = Number(p5Opt.dataset.p5Opt);
        ui.p5Selected = pick;
        store.recordAnswer(q.id, pick === q.answer, {
          section: `Part 5 (${q.topic})`,
          payload: { stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation },
          dailyKind: 'grammar'
        });
        persistResume();
        render();
        return;
      }
      if (t.closest('#p5-prev')) { const len = getFilteredP5().length; ui.p5Index = (ui.p5Index - 1 + len) % len; ui.p5Selected = null; persistResume(); render(); return; }
      if (t.closest('#p5-next')) { const len = getFilteredP5().length; ui.p5Index = (ui.p5Index + 1) % len; ui.p5Selected = null; persistResume(); render(); return; }

      const p6Idx = t.closest('[data-p6-idx]');
      if (p6Idx) { ui.p6Index = Number(p6Idx.dataset.p6Idx); ui.p6Answers = {}; ui.p6Submitted = false; ui.openMenu = null; persistResume(); render(); return; }
      const p6Opt = t.closest('[data-p6-q]');
      if (p6Opt && !ui.p6Submitted) {
        ui.p6Answers[Number(p6Opt.dataset.p6Q)] = Number(p6Opt.dataset.p6O);
        persistResume();
        render();
        return;
      }
      if (t.closest('#p6-submit')) {
        const p6 = T.GRAMMAR_PART6[ui.p6Index];
        p6.questions.forEach((q, qi) => {
          const ok = ui.p6Answers[qi] === q.answer;
          store.recordAnswer(`${p6.id}_${qi}`, ok, {
            section: 'Part 6 短文填空',
            payload: { stem: `${p6.title} — 空格 [${q.blank}]`, options: q.options, answer: q.answer, explanation: q.explanation },
            dailyKind: 'grammar'
          });
        });
        ui.p6Submitted = true;
        persistResume();
        render();
        return;
      }
      if (t.closest('#p6-reset')) { ui.p6Answers = {}; ui.p6Submitted = false; persistResume(); render(); return; }

      // Listening controls
      const lpart = t.closest('[data-lpart]');
      if (lpart) {
        speech.stop(); ui.isPlayingAudio = false; ui.speakingLine = -1;
        ui.listenPart = lpart.dataset.lpart;
        ui.showScript = (ui.listenPart === 'part3' && ui.l3Submitted) || (ui.listenPart === 'part4' && ui.l4Submitted);
        ui.openMenu = null;
        persistResume();
        render();
        return;
      }
      if (t.closest('#listen-jump-first')) {
        speech.stop(); ui.isPlayingAudio = false; ui.showScript = false;
        if (ui.listenPart === 'part1') { ui.l1Index = 0; ui.l1Selected = null; }
        else if (ui.listenPart === 'part2') { ui.l2Index = 0; ui.l2Selected = null; }
        ui.openMenu = null;
        persistResume();
        toast('已回到第 1 題');
        render();
        return;
      }
      if (t.closest('#listen-play')) { playCurrentListening(); return; }
      if (t.closest('#toggle-script')) { ui.showScript = !ui.showScript; render(); return; }

      const l1Opt = t.closest('[data-l1-opt]');
      if (l1Opt && ui.l1Selected === null) {
        const item = T.LISTENING_PART1[ui.l1Index];
        const pick = Number(l1Opt.dataset.l1Opt);
        ui.l1Selected = pick;
        store.recordAnswer(item.id, pick === item.answer, {
          section: 'Part 1 照片聽力',
          payload: { stem: 'Part 1 照片描述題', options: item.options, answer: item.answer, explanation: item.explanation },
          dailyKind: 'listening'
        });
        persistResume();
        render();
        return;
      }
      if (t.closest('#l1-prev')) { speech.stop(); ui.isPlayingAudio = false; ui.l1Index = (ui.l1Index - 1 + T.LISTENING_PART1.length) % T.LISTENING_PART1.length; ui.l1Selected = null; ui.showScript = false; persistResume(); render(); return; }
      if (t.closest('#l1-next')) { speech.stop(); ui.isPlayingAudio = false; ui.l1Index = (ui.l1Index + 1) % T.LISTENING_PART1.length; ui.l1Selected = null; ui.showScript = false; persistResume(); render(); return; }

      const l2Opt = t.closest('[data-l2-opt]');
      if (l2Opt && ui.l2Selected === null) {
        const item = T.LISTENING_PART2[ui.l2Index];
        const pick = Number(l2Opt.dataset.l2Opt);
        ui.l2Selected = pick;
        store.recordAnswer(item.id, pick === item.answer, {
          section: `Part 2 (${item.tag})`,
          payload: { stem: item.question, options: item.options, answer: item.answer, explanation: item.explanation },
          dailyKind: 'listening'
        });
        persistResume();
        render();
        return;
      }
      if (t.closest('#l2-prev')) { speech.stop(); ui.isPlayingAudio = false; ui.l2Index = (ui.l2Index - 1 + T.LISTENING_PART2.length) % T.LISTENING_PART2.length; ui.l2Selected = null; ui.showScript = false; persistResume(); render(); return; }
      if (t.closest('#l2-next')) { speech.stop(); ui.isPlayingAudio = false; ui.l2Index = (ui.l2Index + 1) % T.LISTENING_PART2.length; ui.l2Selected = null; ui.showScript = false; persistResume(); render(); return; }

      const l34Idx = t.closest('[data-l34-idx]');
      if (l34Idx) {
        speech.stop(); ui.isPlayingAudio = false; ui.speakingLine = -1; ui.showScript = false;
        const n = Number(l34Idx.dataset.l34Idx);
        if (ui.listenPart === 'part3') { ui.l3Index = n; ui.l3Answers = {}; ui.l3Submitted = false; }
        else { ui.l4Index = n; ui.l4Answers = {}; ui.l4Submitted = false; }
        ui.openMenu = null;
        persistResume();
        render();
        return;
      }
      const l34Opt = t.closest('[data-l34-q]');
      if (l34Opt) {
        const isP3 = ui.listenPart === 'part3';
        if ((isP3 && ui.l3Submitted) || (!isP3 && ui.l4Submitted)) return;
        const target = isP3 ? ui.l3Answers : ui.l4Answers;
        target[Number(l34Opt.dataset.l34Q)] = Number(l34Opt.dataset.l34O);
        persistResume();
        render();
        return;
      }
      if (t.closest('#l34-submit')) {
        const isP3 = ui.listenPart === 'part3';
        const item = isP3 ? T.LISTENING_PART3[ui.l3Index] : T.LISTENING_PART4[ui.l4Index];
        const ans = isP3 ? ui.l3Answers : ui.l4Answers;
        item.questions.forEach((q, qi) => {
          store.recordAnswer(`${item.id}_${qi}`, ans[qi] === q.answer, {
            section: isP3 ? 'Part 3 聽力對話' : 'Part 4 聽力獨白',
            payload: { stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation },
            dailyKind: 'listening'
          });
        });
        if (isP3) ui.l3Submitted = true; else ui.l4Submitted = true;
        ui.showScript = true;
        persistResume();
        render();
        return;
      }
      if (t.closest('#l34-reset')) {
        if (ui.listenPart === 'part3') { ui.l3Answers = {}; ui.l3Submitted = false; }
        else { ui.l4Answers = {}; ui.l4Submitted = false; }
        ui.showScript = false;
        persistResume();
        render();
        return;
      }
      const lineEl = t.closest('[data-speak-line]');
      if (lineEl) {
        const isP3 = ui.listenPart === 'part3';
        const item = isP3 ? T.LISTENING_PART3[ui.l3Index] : T.LISTENING_PART4[ui.l4Index];
        const ln = item.lines[Number(lineEl.dataset.speakLine)];
        if (ln) speech.speakText(ln.text, { itemAccent: item.accent, speaker: ln.speaker });
        return;
      }

      // Reading controls
      const rIdx = t.closest('[data-r-idx]');
      if (rIdx) { ui.rIndex = Number(rIdx.dataset.rIdx); ui.rAnswers = {}; ui.rSubmitted = false; ui.openMenu = null; persistResume(); render(); return; }
      const rOpt = t.closest('[data-r-q]');
      if (rOpt && !ui.rSubmitted) { ui.rAnswers[Number(rOpt.dataset.rQ)] = Number(rOpt.dataset.rO); persistResume(); render(); return; }
      if (t.closest('#r-submit')) {
        const item = T.READING_PART7[ui.rIndex];
        item.questions.forEach((q, qi) => {
          store.recordAnswer(`${item.id}_${qi}`, ui.rAnswers[qi] === q.answer, {
            section: 'Part 7 閱讀理解',
            payload: { stem: q.stem, options: q.options, answer: q.answer, explanation: q.explanation },
            dailyKind: 'reading'
          });
        });
        ui.rSubmitted = true;
        persistResume();
        render();
        return;
      }
      if (t.closest('#r-reset')) { ui.rAnswers = {}; ui.rSubmitted = false; persistResume(); render(); return; }

      // Mock Test controls
      if (t.closest('#mock-start')) { startMockTest(); return; }
      if (t.closest('#mock-submit')) { finishMockTest(); return; }
      if (t.closest('#mock-play-audio')) {
        const it = ui.mockItems[ui.mockIndex];
        if (!it || !it.audioLines) return;
        if (ui.isPlayingAudio) { speech.stop(); ui.isPlayingAudio = false; render(); return; }
        speech.speakSequence(it.audioLines, {
          itemAccent: it.accent,
          onSilentFallback: notifyAudioBlocked,
          onDone: () => { ui.isPlayingAudio = false; render(); }
        });
        ui.isPlayingAudio = true;
        render();
        return;
      }
      const mOpt = t.closest('[data-mock-opt]');
      if (mOpt) { ui.mockAnswers[ui.mockIndex] = Number(mOpt.dataset.mockOpt); render(); return; }
      if (t.closest('#mock-prev')) { speech.stop(); ui.isPlayingAudio = false; ui.mockIndex = Math.max(0, ui.mockIndex - 1); render(); return; }
      if (t.closest('#mock-next')) {
        speech.stop(); ui.isPlayingAudio = false;
        if (ui.mockIndex === ui.mockItems.length - 1) finishMockTest();
        else { ui.mockIndex += 1; render(); }
        return;
      }
      const mJump = t.closest('[data-mock-jump]');
      if (mJump) { speech.stop(); ui.isPlayingAudio = false; ui.mockIndex = Number(mJump.dataset.mockJump); render(); return; }

      // Review, Account, Cloud Sync & Registration controls
      const copyInp = t.closest('[data-copy-input]');
      if (copyInp) {
        const el = document.getElementById(copyInp.dataset.copyInput);
        const val = el ? String(el.value || '').trim() : '';
        if (!val) { toast('該欄位目前是空的'); return; }
        if (navigator.clipboard) navigator.clipboard.writeText(val).then(() => toast('已複製：' + val));
        return;
      }
      if (t.closest('#save-reg-profile')) {
        const zhName = (document.getElementById('reg-zh-name') || {}).value || '';
        const enName = (document.getElementById('reg-en-name') || {}).value || '';
        const email = (document.getElementById('reg-email') || {}).value || '';
        const phone = (document.getElementById('reg-phone') || {}).value || '';
        const city = (document.getElementById('reg-city') || {}).value || '台北市';
        const address = (document.getElementById('reg-address') || {}).value || '';
        store.updateRegProfile({ zhName: zhName.trim(), enName: enName.trim().toUpperCase(), email: email.trim(), phone: phone.trim(), city, address: address.trim() });
        if (zhName.trim() && !store.get().settings.profileName) {
          store.updateSettings({ profileName: zhName.trim() });
        }
        toast('報名資料已安全儲存於本機');
        render();
        return;
      }
      if (t.closest('#copy-all-reg')) {
        const s = store.get();
        const r = s.regProfile || {};
        const lines = [
          `目標場次：${s.settings.examDate}`,
          `中文姓名：${(document.getElementById('reg-zh-name') || {}).value || r.zhName || ''}`,
          `護照英文名：${(document.getElementById('reg-en-name') || {}).value || r.enName || ''}`,
          `Email：${(document.getElementById('reg-email') || {}).value || r.email || ''}`,
          `手機：${(document.getElementById('reg-phone') || {}).value || r.phone || ''}`,
          `偏好考區：${(document.getElementById('reg-city') || {}).value || r.city || ''}`,
          `寄送地址：${(document.getElementById('reg-address') || {}).value || r.address || ''}`
        ].join('\n');
        if (navigator.clipboard) navigator.clipboard.writeText(lines).then(() => toast('已複製全部報名資料摘要'));
        return;
      }

      const authTab = t.closest('[data-auth-mode]');
      if (authTab) { ui.authMode = authTab.dataset.authMode; render(); return; }
      if (t.closest('#toggle-cloud-setup')) { ui.showCloudSetup = !ui.showCloudSetup; render(); return; }
      if (t.closest('#copy-sql-btn')) {
        if (navigator.clipboard) navigator.clipboard.writeText(cloud.SQL_SCHEMA).then(() => toast('已複製 Supabase 建表 SQL'));
        return;
      }
      if (t.closest('#save-cloud-cfg')) {
        try {
          const url = (document.getElementById('sb-url') || {}).value;
          const key = (document.getElementById('sb-key') || {}).value;
          cloud.saveConfig(url, key);
          ui.showCloudSetup = false;
          toast('雲端資料庫連線已儲存！現在可以註冊或登入了');
          render();
        } catch (err) {
          toast(err.message || '設定格式有誤');
        }
        return;
      }
      if (t.closest('#clear-cloud-cfg')) {
        cloud.clearConfig();
        toast('已清除雲端連線設定');
        render();
        return;
      }
      if (t.closest('#auth-submit-btn')) {
        const email = ((document.getElementById('auth-email') || {}).value || '').trim();
        const pass = (document.getElementById('auth-password') || {}).value || '';
        const name = ((document.getElementById('auth-name') || {}).value || '').trim();
        ui.authBusy = true;
        render();
        const op = ui.authMode === 'signup' ? cloud.signUp(email, pass, name) : cloud.signIn(email, pass);
        op.then((res) => {
          ui.authBusy = false;
          applyTheme();
          syncUiFromResume({ restoreView: false });
          if (res && res.needsEmailConfirm) {
            toast('註冊成功！請到信箱點擊驗證連結後再回來登入');
          } else {
            toast(ui.authMode === 'signup' ? '帳號建立完成並已同步至雲端！' : '登入成功，已同步你的雲端進度！');
          }
          render();
        }).catch((err) => {
          ui.authBusy = false;
          toast(err.message || '登入／註冊失敗');
          render();
        });
        return;
      }
      if (t.closest('#cloud-pull-btn')) {
        cloud.pullProgress().then(() => { applyTheme(); syncUiFromResume({ restoreView: false }); toast('已從雲端更新最新進度'); render(); }).catch((e) => toast(e.message));
        return;
      }
      if (t.closest('#cloud-push-btn')) {
        cloud.pushProgress().then((ok) => { if (ok) toast('進度已上傳至雲端'); render(); });
        return;
      }
      if (t.closest('#cloud-signout-btn')) {
        cloud.signOut();
        toast('已登出雲端帳號（本機紀錄仍保留）');
        render();
        return;
      }
      if (t.closest('#copy-sync-link')) {
        const link = cloud.createSyncLink();
        if (navigator.clipboard) navigator.clipboard.writeText(link).then(() => toast('已複製一鍵同步連結！在另一台裝置打開即自動同步'));
        return;
      }
      if (t.closest('#share-app-btn')) {
        const shareUrl = `${location.origin}${location.pathname}`;
        if (navigator.share) {
          navigator.share({ title: 'TOEIC 1/31 衝刺特訓', text: '免費跨裝置多益衝刺複習 App，一起刷題！', url: shareUrl }).catch(() => {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(shareUrl).then(() => toast('已複製 App 網址，直接傳給朋友就能用！'));
        }
        return;
      }

      const clr = t.closest('[data-clear-mistake]');
      if (clr) { store.removeMistake(clr.dataset.clearMistake); toast('已移出錯題本'); render(); return; }
      if (t.closest('#save-settings')) {
        const nm = ((document.getElementById('set-name') || {}).value || '').trim();
        const d = document.getElementById('set-date').value;
        const sc = Number(document.getElementById('set-score').value);
        const g = Math.max(5, Number(document.getElementById('set-goal').value) || 20);
        store.updateSettings({ profileName: nm, examDate: d || '2027-01-31', targetScore: sc, dailyGoal: g });
        toast('設定已儲存');
        render();
        return;
      }
      if (t.closest('#export-file')) {
        const blob = new Blob([store.exportJSON()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `toeic-progress-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        toast('⬇️ 已下載進度備份檔');
        return;
      }
      if (t.closest('#copy-sync')) {
        const txt = store.exportJSON();
        if (navigator.clipboard) {
          navigator.clipboard.writeText(txt).then(() => toast('📋 已複製備份文字，可貼到另一台裝置'));
        } else {
          const area = document.getElementById('sync-textarea');
          if (area) { area.value = txt; area.select(); document.execCommand('copy'); toast('📋 已複製備份文字'); }
        }
        return;
      }
      if (t.closest('#apply-sync')) {
        const area = document.getElementById('sync-textarea');
        try {
          store.importJSON(area.value.trim());
          applyTheme();
          syncUiFromResume({ restoreView: false });
          toast('✅ 跨裝置進度已成功匯入！');
          render();
        } catch (err) {
          toast('❌ 備份文字格式錯誤，請確認完整複製');
        }
        return;
      }
      if (t.closest('#reset-all')) {
        if (confirm('確定要清除所有單字進度、錯題本與模考紀錄嗎？')) {
          store.resetAll();
          applyTheme();
          syncUiFromResume({ restoreView: false });
          toast('已重置所有學習資料');
          render();
        }
        return;
      }

      // PWA Install
      if (t.closest('#install-pwa-btn') && deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        deferredInstallPrompt.userChoice.finally(() => {
          deferredInstallPrompt = null;
          const btn = document.getElementById('install-pwa-btn');
          if (btn) btn.style.display = 'none';
        });
      }
    });

    // Inputs & Selects
    document.addEventListener('input', (e) => {
      if (e.target.id === 'vocab-search') {
        ui.vocabSearch = e.target.value;
        if (ui.vocabSearch.trim()) ui.vocabIndex = 0;
        else restoreVocabPos(ui.vocabCat, ui.vocabFilter);
        render();
        const el = document.getElementById('vocab-search');
        if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); }
      } else if (e.target.id === 'dictation-input') {
        ui.dictationInput = e.target.value;
      }
    });

    document.addEventListener('change', (e) => {
      if (e.target.id === 'accent-select') {
        store.updateSettings({ accent: e.target.value });
        toast(`口音：${accentLabel(e.target.value)}`);
        render();
      } else if (e.target.id === 'rate-select') {
        store.updateSettings({ speechRate: Number(e.target.value) });
        toast(`語速：${e.target.value}x`);
        render();
      } else if (e.target.id === 'import-file' && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            store.importJSON(reader.result);
            applyTheme();
            syncUiFromResume({ restoreView: false });
            toast('✅ 備份檔匯入成功！');
            render();
          } catch (err) {
            toast('❌ 檔案格式不正確');
          }
        };
        reader.readAsText(e.target.files[0]);
      }
    });

    // Desktop Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        if (e.key === 'Enter' && document.activeElement.id === 'dictation-input') {
          const btn = document.getElementById('dictation-check');
          if (btn) btn.click();
        }
        return;
      }
      if (ui.view === 'vocab' && ui.vocabMode === 'flashcard') {
        if (e.code === 'Space') { e.preventDefault(); ui.vocabFlipped = !ui.vocabFlipped; render(); }
        else if (e.key === 'ArrowRight') { const el = document.getElementById('fc-next'); if (el) el.click(); }
        else if (e.key === 'ArrowLeft') { const el = document.getElementById('fc-prev'); if (el) el.click(); }
        else if (e.key.toLowerCase() === 'r') {
          const item = getFilteredVocab()[ui.vocabIndex];
          if (item) speech.speakText(item.word);
        }
      }
    });
  }

  // ---------- Splash Screen ----------
  function runSplashScreen() {
    const splash = document.getElementById('splash-screen');
    if (!splash) return;
    const sub = document.getElementById('splash-sub');
    if (sub) {
      const days = store.getDaysRemaining();
      const shortDate = store.get().settings.examDate.slice(5).replace('-', '/');
      sub.textContent = days > 0 ? `距離 ${shortDate} 剩 ${days} 天 · 哈士奇帶你衝刺！` : `就是今天！哈士奇陪你上考場！`;
    }
    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add('splash-hide');
      setTimeout(() => { if (splash.parentNode) splash.remove(); }, 400);
    };
    splash.addEventListener('click', dismiss, { once: true });
    setTimeout(dismiss, 1220);
  }

  // ---------- Init ----------
  function init() {
    // Check incoming serverless #sync= transfer link before first render
    const incoming = cloud.consumeIncomingSyncLink();
    if (incoming) {
      if (confirm('偵測到跨裝置進度同步連結，是否匯入並覆蓋本機學習紀錄？')) {
        store.applyCloudState(incoming);
        setTimeout(() => toast('已透過同步連結匯入學習進度！'), 600);
      }
    }

    // Subscribe local store changes to auto-sync when signed in
    store.subscribe(() => {
      cloud.scheduleAutoPush();
    });

    // Refresh UI when cloud sync status changes while on review/dashboard
    cloud.subscribe(() => {
      if (ui.view === 'review' || ui.view === 'dashboard') render();
    });

    applyTheme();
    syncUiFromResume({ restoreView: true });
    bindGlobalEvents();
    bindSwipeBack();
    document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
    if (window.history && window.history.replaceState) {
      try { window.history.replaceState({ toeicView: ui.view }, ''); } catch (e) {}
    }
    window.addEventListener('popstate', () => {
      goBack(true);
    });
    render();
    runSplashScreen();

    // Auto-pull latest cloud progress if user already has an active session
    if (cloud.getSummary().user) {
      const resumeBeforePull = (store.get().resume && store.get().resume.updatedAt) || 0;
      cloud.pullProgress().then(() => {
        applyTheme();
        const resumeAfterPull = (store.get().resume && store.get().resume.updatedAt) || 0;
        if (resumeAfterPull > resumeBeforePull) {
          syncUiFromResume({ restoreView: !userNavigatedSinceBoot });
        }
        render();
      }).catch(() => {});
    }

    // Register Service Worker when served over HTTP(S) with auto-update refresh
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      let swReloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (swReloaded) return;
        swReloaded = true;
        location.reload();
      });
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        reg.update().catch(() => {});
      }).catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const btn = document.getElementById('install-pwa-btn');
      if (btn) btn.style.display = 'grid';
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
