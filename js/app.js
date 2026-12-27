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
    register: '多益線上報名快捷助手',
    review: '帳號、同步 & 錯題設定'
  };

  // UI Session State (ephemeral)
  const ui = {
    view: 'dashboard',
    viewHistory: [],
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

    const backBtn = document.getElementById('topbar-back-btn');
    if (backBtn) {
      backBtn.classList.toggle('hidden', ui.view === 'dashboard' && ui.viewHistory.length === 0);
    }
  }

  function navigate(view, opts = {}) {
    if (!view) return;
    if (view === ui.view && !opts.force) return;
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
    ui.view = view;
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

  function bindSwipeBack() {
    const indicator = document.getElementById('swipe-back-indicator');
    const labelEl = document.getElementById('swipe-back-label');
    if (!indicator) return;

    let active = false;
    let locked = null; // 'h' | 'v'
    let startX = 0;
    let startY = 0;
    let startTime = 0;
    let lastDx = 0;
    let targetView = null;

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

    function resetIndicator() {
      indicator.style.transition = 'transform 0.22s ease, opacity 0.22s ease, background 0.14s ease, color 0.14s ease';
      indicator.style.opacity = '0';
      indicator.style.transform = 'translate(-110%, -50%)';
      indicator.classList.remove('ready');
    }

    document.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      targetView = getBackTarget();
      if (!targetView) return;
      if (isInsideScrollableOrInput(e.target)) return;
      const touch = e.touches[0];
      active = true;
      locked = null;
      startX = touch.clientX;
      startY = touch.clientY;
      startTime = Date.now();
      lastDx = 0;
    }, { passive: true });

    document.addEventListener('touchmove', (e) => {
      if (!active || !e.touches || e.touches.length !== 1) return;
      const touch = e.touches[0];
      const dx = touch.clientX - startX;
      const dy = touch.clientY - startY;

      if (!locked) {
        if (Math.abs(dx) < 12 && Math.abs(dy) < 12) return;
        if (dx > 12 && dx > Math.abs(dy) * 1.65) {
          locked = 'h';
          if (labelEl) {
            const shortNames = {
              dashboard: '總覽', vocab: '單字', grammar: '文法',
              listening: '聽力', reading: '閱讀', mock: '模考',
              register: '報名', review: '帳號'
            };
            labelEl.textContent = `返回${shortNames[targetView] || '上頁'}`;
          }
        } else {
          locked = 'v';
          active = false;
          return;
        }
      }

      if (locked === 'h') {
        lastDx = Math.max(0, dx);
        const progress = Math.min(1, lastDx / 92);
        const shiftPx = -100 + progress * 100;
        indicator.style.transition = 'background 0.14s ease, color 0.14s ease';
        indicator.style.opacity = String(Math.min(1, progress * 1.15));
        indicator.style.transform = `translate(${shiftPx}%, -50%)`;
        indicator.classList.toggle('ready', lastDx >= 78);
      }
    }, { passive: true });

    document.addEventListener('touchend', () => {
      if (!active) return;
      active = false;
      const dt = Date.now() - startTime;
      const shouldGoBack = locked === 'h' && (lastDx >= 78 || (lastDx >= 48 && dt < 260));
      resetIndicator();
      if (shouldGoBack) {
        if (navigator.vibrate) try { navigator.vibrate(10); } catch (e) {}
        goBack(false);
      }
      locked = null;
      lastDx = 0;
    }, { passive: true });

    document.addEventListener('touchcancel', () => {
      if (active) resetIndicator();
      active = false;
      locked = null;
      lastDx = 0;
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
    const masteredVocab = Object.values(s.vocabStatus).filter((v) => v.level === 3).length;
    const starredVocab = Object.values(s.vocabStatus).filter((v) => v.starred).length;
    const mistakeCount = Object.keys(s.mistakes).length;
    const answeredList = Object.values(s.answered);
    const totalDone = answeredList.length;
    const accuracy = totalDone
      ? Math.round((answeredList.filter((x) => x.correct).length / totalDone) * 100)
      : 0;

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
            <h1 class="hero-title">1/31 多益衝刺特訓基地</h1>
            <p class="hero-sub">每日目標 ${prog.goal} 題，維持專注節奏穩健邁向金色證書。</p>
            <div class="hero-actions">
              <button class="hero-btn-light" data-jump="register">多益線上報名快捷 →</button>
              <button class="hero-btn-ghost" data-jump="review">${c.user ? `已登入：${esc(s.settings.profileName || c.user.email)}` : '帳號登入 / 跨裝置同步'}</button>
            </div>
          </div>
        </div>
        <div class="countdown-box">
          <div class="cd-unit">
            <div class="cd-num">${days}</div>
            <div class="cd-lbl">剩餘天數</div>
          </div>
          <div class="cd-unit">
            <div class="cd-num">${s.streak}</div>
            <div class="cd-lbl">連續天數</div>
          </div>
        </div>
      </section>

      <div class="grid-4" style="margin-bottom:18px">
        <div class="card stat-card">
          <div class="stat-label">今日衝刺進度</div>
          <div class="stat-value">${prog.actions} / ${prog.goal}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
          <div class="stat-sub">完成度 ${prog.pct}%</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">核心單字精熟</div>
          <div class="stat-value">${masteredVocab} <span style="font-size:15px;color:var(--text-muted)">/ ${totalVocab}</span></div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((masteredVocab / totalVocab) * 100)}%"></div></div>
          <div class="stat-sub">已收藏星號 ${starredVocab} 字</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">題庫正確率</div>
          <div class="stat-value">${totalDone ? accuracy + '%' : '--'}</div>
          <div class="stat-sub">累計作答 ${totalDone} 題</div>
        </div>
        <div class="card stat-card">
          <div class="stat-label">待清錯題本</div>
          <div class="stat-value" style="color:${mistakeCount ? 'var(--danger)' : 'var(--success)'}">${mistakeCount}</div>
          <div class="stat-sub">${mistakeCount ? '點擊下方立即消滅弱點' : '目前零積壓，保持節奏'}</div>
        </div>
      </div>

      <h2 style="margin:6px 0 12px;font-size:17px;font-weight:800;letter-spacing:-0.01em">快速開始今日訓練</h2>
      <div class="grid-3" style="margin-bottom:22px">
        <div class="card quick-action-card" data-jump="vocab">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.cards}</div><span class="badge badge-primary">120 核心詞</span></div>
          <div style="font-weight:800;font-size:16px">單字閃卡 &amp; 聽辨測驗</div>
          <div style="font-size:13px;color:var(--text-muted)">8 大商務情境、美英澳發音、間隔複習與聽音拼字模式。</div>
        </div>
        <div class="card quick-action-card" data-jump="grammar">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.pen}</div><span class="badge badge-accent">Part 5–6</span></div>
          <div style="font-weight:800;font-size:16px">高頻文法填空衝刺</div>
          <div style="font-size:13px;color:var(--text-muted)">詞性、時態、連接詞/介系詞、倒裝句與商業書信克漏字。</div>
        </div>
        <div class="card quick-action-card" data-jump="listening">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.headphones}</div><span class="badge badge-warning">多國口音</span></div>
          <div style="font-weight:800;font-size:16px">聽力 Part 1–4 實戰</div>
          <div style="font-size:13px;color:var(--text-muted)">圖片情境、Part 2 陷阱拆解、雙人對話與廣播獨白，支援調速與盲聽。</div>
        </div>
        <div class="card quick-action-card" data-jump="reading">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.doc}</div><span class="badge badge-success">Part 7</span></div>
          <div style="font-weight:800;font-size:16px">商務閱讀與雙篇比對</div>
          <div style="font-size:13px;color:var(--text-muted)">擬真電郵、Slack 群組對話、政策公告與訂單跨篇對照題。</div>
        </div>
        <div class="card quick-action-card" data-jump="mock">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.timer}</div><span class="badge badge-primary">15 分鐘</span></div>
          <div style="font-weight:800;font-size:16px">計時模擬小測驗</div>
          <div style="font-size:13px;color:var(--text-muted)">聽讀混合抽題、倒數計時施壓、即時換算多益 990 預估落點。</div>
        </div>
        <div class="card quick-action-card" data-jump="review">
          <div class="qa-top"><div class="qa-icon">${SVG_ICONS.bookmark}</div><span class="badge ${mistakeCount ? 'badge-danger' : 'badge-success'}">${mistakeCount} 錯題</span></div>
          <div style="font-weight:800;font-size:16px">錯題本 &amp; 跨裝置備份</div>
          <div style="font-size:13px;color:var(--text-muted)">複習所有答錯題目與星號單字，並支援進度匯出到手機/平板/電腦。</div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px">
          <h2 style="margin:0;font-size:17px;font-weight:800">1/31 考前 5 週衝刺藍圖</h2>
          <span class="badge badge-primary">目前建議階段：倒數第 ${Math.min(5, weeksLeft)} 週</span>
        </div>
        <div class="plan-list">
          ${sprintPlan.map((p) => `
            <div class="plan-row ${Math.min(5, weeksLeft) === p.w ? 'current-week' : ''}">
              <span class="badge ${Math.min(5, weeksLeft) === p.w ? 'badge-primary' : ''}">${Math.min(5, weeksLeft) === p.w ? '本週重點' : '規劃'}</span>
              <div>
                <div style="font-weight:800;font-size:14.5px">${p.title}</div>
                <div style="font-size:13.5px;color:var(--text-muted)">${p.desc}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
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

    let bodyHtml = '';
    if (!list.length) {
      bodyHtml = `<div class="card" style="text-align:center;padding:40px 20px">
        <div style="font-size:36px;margin-bottom:8px">🔍</div>
        <div style="font-weight:800;margin-bottom:6px">目前篩選條件沒有符合的單字</div>
        <button class="btn-secondary" id="vocab-reset-filter">重設篩選條件</button>
      </div>`;
    } else if (ui.vocabMode === 'flashcard') {
      const item = list[ui.vocabIndex];
      const st = vs[item.id] || { level: 0, starred: false };
      const lvlMap = ['尚未學習', '不熟（高頻出現）', '普通（加強複習）', '已精熟 ✅'];
      const lvlBadge = ['badge', 'badge-danger', 'badge-warning', 'badge-success'][st.level];

      bodyHtml = `
        <div class="flashcard-stage">
          <div class="flashcard ${ui.vocabFlipped ? 'flipped' : ''}" id="fc-card">
            <div class="fc-face fc-front">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  <span class="badge badge-primary">${esc(item.category)}</span>
                  <span class="badge">目標 ${item.level}+</span>
                  <span class="badge ${lvlBadge}">${lvlMap[st.level]}</span>
                </div>
                <button class="icon-btn" data-star-vocab="${item.id}" title="收藏單字">${st.starred ? '⭐' : '☆'}</button>
              </div>
              <div>
                <div class="fc-word">${esc(item.word)}</div>
                <div class="fc-phonetic">${esc(item.pos)} &nbsp; ${esc(item.ipa)}</div>
                <div style="text-align:center">
                  <button class="btn-secondary btn-sm" data-speak="${esc(item.word)}">🔊 朗讀單字</button>
                </div>
              </div>
              <div style="text-align:center;font-size:13px;color:var(--text-muted)">
                點擊卡片翻面看中文解釋與多益例句 (${ui.vocabIndex + 1} / ${list.length})
              </div>
            </div>

            <div class="fc-face fc-back">
              <div style="display:flex;justify-content:space-between;align-items:center">
                <span class="badge badge-primary">${esc(item.word)} · ${esc(item.pos)}</span>
                <button class="icon-btn" data-star-vocab="${item.id}" title="收藏單字">${st.starred ? '⭐' : '☆'}</button>
              </div>
              <div>
                <div class="fc-meaning">${esc(item.meaning)}</div>
                <div style="text-align:center;font-size:13px;color:var(--text-muted);margin-bottom:12px">
                  常見搭配：<strong>${esc(item.collocation)}</strong>
                </div>
                <div class="fc-example">
                  <div style="display:flex;justify-content:space-between;gap:8px;align-items:flex-start">
                    <span>${esc(item.example)}</span>
                    <button class="icon-btn" style="width:32px;height:32px;flex-shrink:0" data-speak="${esc(item.example)}" title="朗讀例句">🔊</button>
                  </div>
                  <div class="fc-example-zh">${esc(item.exampleZh)}</div>
                </div>
              </div>
              <div style="text-align:center;font-size:12.5px;color:var(--text-muted)">請在下方評定熟悉度以安排複習</div>
            </div>
          </div>
        </div>

        <div class="fc-controls">
          <button class="btn-ghost" id="fc-prev">← 上一字</button>
          <button class="btn-secondary" id="fc-flip">🔄 翻面</button>
          <button class="btn-ghost" id="fc-next">下一字 →</button>
        </div>

        <div class="srs-row">
          <button class="btn-danger" data-srs="1">😵 不熟</button>
          <button class="btn-warning" data-srs="2">🤔 普通</button>
          <button class="btn-success" data-srs="3">😎 精熟</button>
        </div>
        <div class="kbd-hint">電腦快捷鍵：空白鍵翻面 · ← / → 切換單字 · R 聽發音</div>
      `;
    } else if (ui.vocabMode === 'quiz') {
      if (!ui.vocabQuiz) ui.vocabQuiz = buildVocabQuiz(list);
      const q = ui.vocabQuiz;
      const done = q.selected !== null;
      bodyHtml = `
        <div class="card question-card">
          <div class="q-meta">
            <span class="badge badge-primary">${esc(q.target.category)} · ${q.target.level}+</span>
            <button class="btn-secondary btn-sm" data-speak="${esc(q.target.word)}">🔊 聽發音</button>
          </div>
          <div style="text-align:center;margin:10px 0 20px">
            <div style="font-size:32px;font-weight:900">${esc(q.target.word)}</div>
            <div style="color:var(--text-muted);font-size:14px">${esc(q.target.pos)} ${esc(q.target.ipa)}</div>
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
              <div class="explain-title">${q.selected === q.answerIdx ? '✅ 答對了！' : '❌ 正解是 ' + 'ABCD'[q.answerIdx]}</div>
              <div><strong>例句：</strong>${esc(q.target.example)}</div>
              <div style="color:var(--text-muted);font-size:13.5px;margin-top:2px">${esc(q.target.exampleZh)}</div>
              <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap">
                <button class="btn-primary" id="vq-next">下一題 →</button>
                <button class="btn-ghost btn-sm" data-speak="${esc(q.target.example)}">🔊 朗讀例句</button>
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
            <span class="badge badge-primary">聽音拼字特訓 (${ui.vocabIndex + 1}/${list.length})</span>
            <span class="badge">${esc(item.category)}</span>
          </div>
          <div style="text-align:center;padding:12px 0 18px">
            <button class="btn-primary" data-speak="${esc(item.word)}" style="font-size:16px;padding:12px 24px">🔊 播放單字發音</button>
            <div style="margin-top:12px;font-size:16px;font-weight:700">${esc(item.meaning)} <span style="color:var(--text-muted);font-weight:500">(${esc(item.pos)})</span></div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:4px">提示：首字母 <strong>${item.word[0].toUpperCase()}</strong>，共 ${item.word.length} 個字母</div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <input class="input" id="dictation-input" style="flex:1;min-width:200px" placeholder="輸入聽到的英文單字..." value="${esc(ui.dictationInput)}" autocomplete="off" autocapitalize="none" spellcheck="false" />
            <button class="btn-primary" id="dictation-check">檢查拼字</button>
            <button class="btn-ghost" id="dictation-next">下一字 →</button>
          </div>
          ${ui.dictationChecked ? `
            <div class="explain-box" style="border-left-color:${isRight ? 'var(--success)' : 'var(--danger)'}">
              <div class="explain-title">${isRight ? '✅ 拼字完全正確！' : '❌ 正確拼法：' + esc(item.word)}</div>
              <div>${esc(item.example)}</div>
              <div style="color:var(--text-muted);font-size:13.5px">${esc(item.exampleZh)}</div>
            </div>
          ` : ''}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="vocab-list-grid">
          ${list.map((item) => {
            const st = vs[item.id] || { level: 0, starred: false };
            return `
              <div class="vocab-mini">
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <div>
                    <strong style="font-size:17px">${esc(item.word)}</strong>
                    <span style="font-size:12px;color:var(--text-muted);margin-left:4px">${esc(item.pos)}</span>
                  </div>
                  <div style="display:flex;gap:4px">
                    <button class="icon-btn" style="width:32px;height:32px" data-speak="${esc(item.word)}">🔊</button>
                    <button class="icon-btn" style="width:32px;height:32px" data-star-vocab="${item.id}">${st.starred ? '⭐' : '☆'}</button>
                  </div>
                </div>
                <div style="color:var(--primary);font-weight:700;font-size:14.5px">${esc(item.meaning)}</div>
                <div style="font-size:12.5px;color:var(--text-muted)">${esc(item.example)}</div>
                <div style="display:flex;gap:6px;margin-top:auto;padding-top:4px">
                  <span class="badge">${esc(item.category)}</span>
                  ${st.level === 3 ? '<span class="badge badge-success">已精熟</span>' : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <div class="page-head">
        <div>
          <h1 class="page-title">📚 核心單字特訓</h1>
          <p class="page-desc">精選 120 個多益必考高頻商業詞彙，支援美/英/澳發音與間隔複習</p>
        </div>
        <input class="input" id="vocab-search" placeholder="🔎 搜尋單字或中文..." value="${esc(ui.vocabSearch)}" style="width:210px" />
      </div>

      <div class="tabs">
        <button class="tab-btn ${ui.vocabMode === 'flashcard' ? 'active' : ''}" data-vmode="flashcard">🃏 閃卡記憶</button>
        <button class="tab-btn ${ui.vocabMode === 'quiz' ? 'active' : ''}" data-vmode="quiz">⚡ 四選一測驗</button>
        <button class="tab-btn ${ui.vocabMode === 'dictation' ? 'active' : ''}" data-vmode="dictation">🎧 聽音拼字</button>
        <button class="tab-btn ${ui.vocabMode === 'list' ? 'active' : ''}" data-vmode="list">📋 單字總表 (${list.length})</button>
      </div>

      <div class="filter-bar">
        ${T.VOCAB_CATEGORIES.map((c) => `<button class="chip ${ui.vocabCat === c ? 'active' : ''}" data-vcat="${esc(c)}">${esc(c)}</button>`).join('')}
        <span style="margin-left:auto;display:flex;gap:6px">
          <button class="chip ${ui.vocabFilter === 'all' ? 'active' : ''}" data-vfil="all">全部</button>
          <button class="chip ${ui.vocabFilter === 'unmastered' ? 'active' : ''}" data-vfil="unmastered">未精熟</button>
          <button class="chip ${ui.vocabFilter === 'starred' ? 'active' : ''}" data-vfil="starred">⭐ 星號</button>
        </span>
      </div>

      ${bodyHtml}
    `;
  }

  // ---------- 3. GRAMMAR VIEW (Part 5 & Part 6) ----------
  function getFilteredP5() {
    if (ui.grammarTopic === '全部') return T.GRAMMAR_PART5;
    return T.GRAMMAR_PART5.filter((q) => q.topic === ui.grammarTopic);
  }

  function renderGrammar() {
    if (ui.grammarPart === 'part5') {
      const list = getFilteredP5();
      if (ui.p5Index >= list.length) ui.p5Index = 0;
      const q = list[ui.p5Index];
      const answered = ui.p5Selected !== null;
      const stemHtml = esc(q.stem).replace(
        '_______',
        `<span class="blank-slot">${answered ? esc(q.options[q.answer]) : '______'}</span>`
      );

      return `
        <div class="page-head">
          <div>
            <h1 class="page-title">✍️ 文法填空衝刺</h1>
            <p class="page-desc">鎖定多益 Part 5 單句填空與 Part 6 商務短文填空高頻考點</p>
          </div>
        </div>

        <div class="tabs">
          <button class="tab-btn active" data-gpart="part5">Part 5 單句填空 (${T.GRAMMAR_PART5.length}題)</button>
          <button class="tab-btn" data-gpart="part6">Part 6 短文填空 (${T.GRAMMAR_PART6.length}篇)</button>
        </div>

        <div class="filter-bar">
          ${T.GRAMMAR_TOPICS.map((tp) => `<button class="chip ${ui.grammarTopic === tp ? 'active' : ''}" data-gtopic="${esc(tp)}">${esc(tp)}</button>`).join('')}
        </div>

        <div class="card question-card">
          <div class="q-meta">
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <span class="badge badge-primary">第 ${ui.p5Index + 1} / ${list.length} 題</span>
              <span class="badge badge-accent">${esc(q.topic)}</span>
              <span class="badge">目標 ${q.level}+</span>
            </div>
            <button class="btn-ghost btn-sm" data-speak="${esc(q.stem.replace('_______', q.options[q.answer]))}">🔊 聽完整句</button>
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
                ${ui.p5Selected === q.answer ? '✅ 答對了！' : '❌ 答錯了（已自動加入錯題本）'}
                <span class="badge badge-primary">${esc(q.rule)}</span>
              </div>
              <div style="margin-bottom:6px">${esc(q.explanation)}</div>
              <div style="color:var(--text-muted);font-size:13.5px"><strong>中文翻譯：</strong>${esc(q.translation)}</div>
            </div>
          ` : ''}

          <div style="display:flex;justify-content:space-between;margin-top:18px;gap:10px">
            <button class="btn-ghost" id="p5-prev">← 上一題</button>
            <button class="btn-primary" id="p5-next">下一題 →</button>
          </div>
        </div>
      `;
    }

    // Part 6
    const p6 = T.GRAMMAR_PART6[ui.p6Index];
    return `
      <div class="page-head">
        <div>
          <h1 class="page-title">✍️ 文法填空衝刺</h1>
          <p class="page-desc">Part 6 商務短文填空：同時訓練文法判斷與插入句文意連貫</p>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn" data-gpart="part5">Part 5 單句填空 (${T.GRAMMAR_PART5.length}題)</button>
        <button class="tab-btn active" data-gpart="part6">Part 6 短文填空 (${T.GRAMMAR_PART6.length}篇)</button>
      </div>

      <div class="filter-bar">
        ${T.GRAMMAR_PART6.map((item, idx) => `<button class="chip ${ui.p6Index === idx ? 'active' : ''}" data-p6-idx="${idx}">第 ${idx + 1} 篇：${esc(item.title)}</button>`).join('')}
      </div>

      <div class="reading-layout">
        <div class="doc-card">
          <div class="doc-header">
            <div class="doc-type">${esc(p6.docType)}</div>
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
                <div style="font-weight:800;margin-bottom:10px">空格 [${q.blank}] 選擇最適合的答案</div>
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
              ? `<button class="btn-primary full-width" id="p6-submit">對答案與看詳解</button>`
              : `<button class="btn-secondary full-width" id="p6-reset">重新作答本篇</button>`}
          </div>
        </div>
      </div>
    `;
  }

  // ---------- 4. LISTENING VIEW (Part 1-4) ----------
  function renderAudioControls(itemAccent, playLabel) {
    const settings = store.get().settings;
    return `
      <div class="audio-panel">
        <div class="audio-row">
          <button class="btn-primary" id="listen-play">${ui.isPlayingAudio ? '⏹ 停止播放' : '▶ ' + playLabel}</button>
          <div class="wave-bars ${ui.isPlayingAudio ? 'playing' : ''}" aria-hidden="true">
            <span></span><span></span><span></span><span></span>
          </div>
          <select class="select" id="accent-select" style="min-height:36px;padding:4px 10px;font-size:13px" title="口音選擇">
            <option value="AUTO" ${settings.accent === 'AUTO' ? 'selected' : ''}>🌍 自動多口音 (${accentLabel(itemAccent)})</option>
            <option value="US" ${settings.accent === 'US' ? 'selected' : ''}>🇺🇸 美式口音 (US)</option>
            <option value="UK" ${settings.accent === 'UK' ? 'selected' : ''}>🇬🇧 英式口音 (UK)</option>
            <option value="AU" ${settings.accent === 'AU' ? 'selected' : ''}>🇦🇺 澳式口音 (AU)</option>
            <option value="CA" ${settings.accent === 'CA' ? 'selected' : ''}>🇨🇦 加式口音 (CA)</option>
          </select>
          <select class="select" id="rate-select" style="min-height:36px;padding:4px 10px;font-size:13px" title="語速調整">
            ${[0.8, 0.9, 1.0, 1.15, 1.25].map((r) => `<option value="${r}" ${Number(settings.speechRate) === r ? 'selected' : ''}>⚡ ${r}x 語速</option>`).join('')}
          </select>
          <button class="btn-ghost btn-sm" id="test-sound-btn" title="測試手機聲音是否正常">🔔 測試聲音</button>
          <button class="btn-ghost btn-sm" id="toggle-script" style="margin-left:auto">${ui.showScript ? '🙈 隱藏聽力稿' : '📝 顯示聽力稿'}</button>
        </div>
        <div style="margin-top:8px;font-size:12px;color:var(--text-muted)">💡 手機若沒聲音：請關閉側邊靜音開關、調高媒體音量，或點「🔔 測試聲音」檢查。</div>
        ${!speech.isSupported() ? '<div style="margin-top:6px;font-size:12.5px;color:var(--danger)">此瀏覽器不支援語音朗讀，請點擊「顯示聽力稿」搭配練習，或使用 Safari / Chrome / Edge。</div>' : ''}
      </div>
    `;
  }

  function renderListening() {
    let body = '';

    if (ui.listenPart === 'part1') {
      const list = T.LISTENING_PART1;
      const item = list[ui.l1Index];
      const answered = ui.l1Selected !== null;
      const reveal = answered || ui.showScript;

      body = `
        <div class="card question-card">
          <div class="q-meta">
            <span class="badge badge-primary">Part 1 照片描述 · 第 ${ui.l1Index + 1} / ${list.length} 題</span>
            <span class="badge">預設口音：${accentLabel(item.accent)}</span>
          </div>
          <div class="scene-frame">${T.SCENES[item.scene] || ''}</div>
          ${renderAudioControls(item.accent, '播放 A–D 選項音檔')}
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
                  <div>${reveal ? esc(opt) : `點擊收聽並選出符合圖片的敘述 (${'ABCD'[idx]})`}</div>
                  ${reveal ? `<div style="font-size:13px;color:var(--text-muted);font-weight:500">${esc(item.optionsZh[idx])}</div>` : ''}
                </div>
              </button>`;
            }).join('')}
          </div>
          ${answered ? `
            <div class="explain-box">
              <div class="explain-title">${ui.l1Selected === item.answer ? '✅ 答對了！' : '❌ 正解是 (' + 'ABCD'[item.answer] + ')'}</div>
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

      body = `
        <div class="card question-card">
          <div class="q-meta">
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <span class="badge badge-primary">Part 2 應答問題 · 第 ${ui.l2Index + 1} / ${list.length} 題</span>
              <span class="badge badge-warning">考點：${esc(item.tag)}</span>
            </div>
            <span class="badge">口音：${accentLabel(item.accent)}</span>
          </div>
          ${renderAudioControls(item.accent, '盲聽題目與 A–C 回應')}
          <div style="padding:14px 16px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:14px">
            <div style="font-weight:800;font-size:16px">${reveal ? esc(item.question) : '🎧 盲聽模式：請按上方播放鍵聆聽問句與三個回應'}</div>
            ${reveal ? `<div style="font-size:13.5px;color:var(--text-muted);margin-top:4px">${esc(item.questionZh)}</div>` : ''}
          </div>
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
                  ${reveal ? `<div style="font-size:13px;color:var(--text-muted);font-weight:500">${esc(item.optionsZh[idx])}</div>` : ''}
                </div>
              </button>`;
            }).join('')}
          </div>
          ${answered ? `
            <div class="explain-box">
              <div class="explain-title">${ui.l2Selected === item.answer ? '✅ 識破陷阱，答對了！' : '❌ 正解是 (' + 'ABC'[item.answer] + ')'}</div>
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

      body = `
        <div class="filter-bar">
          ${list.map((it, i) => `<button class="chip ${idx === i ? 'active' : ''}" data-l34-idx="${i}">${esc(it.title)}</button>`).join('')}
        </div>

        <div class="card" style="margin-bottom:16px">
          <div class="q-meta">
            <span class="badge badge-primary">${isP3 ? 'Part 3 簡短對話' : 'Part 4 簡短獨白'}</span>
            <span class="badge">預設口音：${accentLabel(item.accent)}</span>
          </div>
          ${renderAudioControls(item.accent, isP3 ? '播放完整雙人對話' : '播放完整獨白廣播')}
          ${ui.showScript || submitted ? `
            <div class="transcript-box">
              <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:8px;font-weight:700">點擊任意句子可單句重聽：</div>
              ${item.lines.map((ln, li) => `
                <div class="transcript-line ${ui.speakingLine === li ? 'speaking' : ''}" data-speak-line="${li}">
                  <div><span class="speaker-tag">${esc(ln.speaker === 'M' ? '👨 Man' : ln.speaker === 'W' ? '👩 Woman' : '🎙️ ' + ln.speaker)}</span>${esc(ln.text)}</div>
                  <div class="transcript-zh">${esc(ln.zh)}</div>
                </div>
              `).join('')}
            </div>
          ` : `<div style="font-size:13.5px;color:var(--text-muted)">💡 實戰技巧：先快速掃描下方 3 個題幹，再按「播放」抓關鍵字，對完答案後可展開中英對照聽力稿！</div>`}
        </div>

        <div style="display:flex;flex-direction:column;gap:14px">
          ${item.questions.map((q, qi) => {
            const picked = answers[qi];
            return `
              <div class="card card-compact">
                <div style="font-weight:800;font-size:15.5px;margin-bottom:10px">${qi + 1}. ${esc(q.stem)}</div>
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
              ? `<button class="btn-primary full-width" id="l34-submit">提交答案並展開聽力稿</button>`
              : `<button class="btn-secondary full-width" id="l34-reset">重新練習本組</button>`}
          </div>
        </div>
      `;
    }

    return `
      <div class="page-head">
        <div>
          <h1 class="page-title">🎧 多口音聽力特訓</h1>
          <p class="page-desc">支援美、英、澳、加四國口音切換與 0.8x–1.25x 語速控制，還原多益真實考場</p>
        </div>
      </div>

      <div class="tabs">
        <button class="tab-btn ${ui.listenPart === 'part1' ? 'active' : ''}" data-lpart="part1">Part 1 照片 (${T.LISTENING_PART1.length})</button>
        <button class="tab-btn ${ui.listenPart === 'part2' ? 'active' : ''}" data-lpart="part2">Part 2 應答 (${T.LISTENING_PART2.length})</button>
        <button class="tab-btn ${ui.listenPart === 'part3' ? 'active' : ''}" data-lpart="part3">Part 3 對話 (${T.LISTENING_PART3.length}組)</button>
        <button class="tab-btn ${ui.listenPart === 'part4' ? 'active' : ''}" data-lpart="part4">Part 4 獨白 (${T.LISTENING_PART4.length}組)</button>
      </div>

      ${body}
    `;
  }

  // ---------- 5. READING VIEW (Part 7) ----------
  function renderDocument(doc) {
    if (doc.type === 'CHAT') {
      return `
        <div class="doc-card">
          <div class="doc-header">
            <div class="doc-type">💬 INSTANT MESSAGE THREAD</div>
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
          <div class="doc-type">${esc(doc.type)}</div>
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
    return `
      <div class="page-head">
        <div>
          <h1 class="page-title">📄 閱讀理解 Part 7</h1>
          <p class="page-desc">商務電郵、群組即時訊息、政策公告與雙篇跨文件比對題型</p>
        </div>
      </div>

      <div class="filter-bar">
        ${T.READING_PART7.map((r, i) => `<button class="chip ${ui.rIndex === i ? 'active' : ''}" data-r-idx="${i}">第 ${i + 1} 組：${esc(r.title)}</button>`).join('')}
      </div>

      <div class="reading-layout">
        <div style="display:flex;flex-direction:column;gap:16px">
          <div><span class="badge badge-primary">${esc(item.badge)}</span></div>
          ${item.documents.map(renderDocument).join('')}
        </div>

        <div style="display:flex;flex-direction:column;gap:14px">
          ${item.questions.map((q, qi) => {
            const picked = ui.rAnswers[qi];
            return `
              <div class="card card-compact">
                <div style="font-weight:800;font-size:15.5px;margin-bottom:10px">${qi + 1}. ${esc(q.stem)}</div>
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
              ? `<button class="btn-primary full-width" id="r-submit">對答案與看詳解</button>`
              : `<button class="btn-secondary full-width" id="r-reset">重新練習本組</button>`}
          </div>
        </div>
      </div>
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
      ui.mockSecondsLeft -= 1;
      const el = document.getElementById('mock-timer');
      if (el) {
        const m = String(Math.floor(Math.max(0, ui.mockSecondsLeft) / 60)).padStart(2, '0');
        const s = String(Math.max(0, ui.mockSecondsLeft) % 60).padStart(2, '0');
        el.textContent = `⏱ ${m}:${s}`;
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
      return `
        <div class="page-head">
          <div>
            <h1 class="page-title">⏱️ 計時模擬小測驗</h1>
            <p class="page-desc">15 分鐘聽讀混合實戰（Part 1 + 2 + 5 + 7），考完自動換算多益 990 分預估落點</p>
          </div>
        </div>

        <div class="card" style="text-align:center;padding:34px 22px;margin-bottom:18px">
          <div style="font-size:46px;margin-bottom:8px">🏆</div>
          <h2 style="margin:0 0 8px">準備好進入 1/31 實戰模式了嗎？</h2>
          <p style="color:var(--text-muted);max-width:540px;margin:0 auto 20px">
            系統將隨機抽選 2 題照片描述、4 題應答聽力、6 題 Part 5 文法與 1 組 Part 7 商務閱讀，限時 15 分鐘。答錯題目將自動收錄至錯題本。
          </p>
          <button class="btn-primary" id="mock-start" style="font-size:16px;padding:12px 28px">🚀 開始計時模考</button>
        </div>

        ${hist.length ? `
          <div class="card">
            <h3 style="margin:0 0 12px">📈 歷史模考成績紀錄</h3>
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
      <div class="page-head">
        <div>
          <h1 class="page-title">多益線上報名快捷助手</h1>
          <p class="page-desc">一鍵前往台灣多益官方報名網站，並自動帶入 App 已知場次與個人資料，點一下即可複製貼上</p>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px">
          <div>
            <div style="font-weight:800;font-size:17px">台灣多益官方報名直達捷徑</div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:2px">目標場次已自動帶入：<strong>${esc(s.settings.examDate)}</strong>（目標 ${s.settings.targetScore} 分）</div>
          </div>
          <span class="badge badge-primary">官方認證網域</span>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px">
          <a class="btn-primary" href="https://www.examservice.com.tw/" target="_blank" rel="noopener noreferrer" style="text-decoration:none">
            前往多益線上報名（測驗服務專區）↗
          </a>
          <a class="btn-secondary" href="https://www.toeic.com.tw/" target="_blank" rel="noopener noreferrer" style="text-decoration:none">
            查詢最新場次與簡章（TOEIC 官網）↗
          </a>
        </div>
        <div style="margin-top:12px;font-size:12.5px;color:var(--text-muted);line-height:1.55">
          安全說明：受瀏覽器跨站安全政策限制，App 無法直接寫入多益官網表單。上方已自動帶入你的目標日期與帳號資料，填好下方常用資料後點欄位右側「複製」即可秒貼到官網。
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:18px">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px">
            <h2 style="margin:0;font-size:16.5px">已帶入的報名常用資料</h2>
            <span class="badge">僅存本機・不上傳雲端</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:11px">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
              報考場次日期（自動帶入 App 設定）
              <div class="copy-row">
                <input type="text" class="input" id="reg-exam-date" value="${esc(s.settings.examDate)}" readonly />
                <button class="btn-ghost btn-sm" data-copy-input="reg-exam-date">複製</button>
              </div>
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
              中文姓名
              <div class="copy-row">
                <input type="text" class="input" id="reg-zh-name" value="${esc(autoName)}" placeholder="例：王小明" />
                <button class="btn-ghost btn-sm" data-copy-input="reg-zh-name">複製</button>
              </div>
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
              護照英文姓名（需與護照一致，用於多益證書）
              <div class="copy-row">
                <input type="text" class="input" id="reg-en-name" value="${esc(reg.enName || '')}" placeholder="例：WANG, XIAO-MING" />
                <button class="btn-ghost btn-sm" data-copy-input="reg-en-name">複製</button>
              </div>
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
              聯絡 Email（已登入會自動帶入）
              <div class="copy-row">
                <input type="email" class="input" id="reg-email" value="${esc(autoEmail)}" placeholder="you@example.com" />
                <button class="btn-ghost btn-sm" data-copy-input="reg-email">複製</button>
              </div>
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
              手機號碼
              <div class="copy-row">
                <input type="tel" class="input" id="reg-phone" value="${esc(reg.phone || '')}" placeholder="09xx-xxx-xxx" />
                <button class="btn-ghost btn-sm" data-copy-input="reg-phone">複製</button>
              </div>
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
              偏好考區
              <div class="copy-row">
                <select class="select" id="reg-city">
                  ${cities.map((ct) => `<option value="${ct}" ${(reg.city || '台北市') === ct ? 'selected' : ''}>${ct}</option>`).join('')}
                </select>
                <button class="btn-ghost btn-sm" data-copy-input="reg-city">複製</button>
              </div>
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
              成績單寄送地址
              <div class="copy-row">
                <input type="text" class="input" id="reg-address" value="${esc(reg.address || '')}" placeholder="縣市鄉鎮市區路街號樓" />
                <button class="btn-ghost btn-sm" data-copy-input="reg-address">複製</button>
              </div>
            </label>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:4px">
              <button class="btn-primary" id="save-reg-profile">儲存報名資料</button>
              <button class="btn-secondary" id="copy-all-reg">一鍵複製全部摘要</button>
            </div>
          </div>
        </div>

        <div class="card">
          <h2 style="margin:0 0 12px;font-size:16.5px">報名前必備檢核清單</h2>
          <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px">
            <label class="checklist-item">
              <input type="checkbox" style="margin-top:3px" />
              <span><strong>2 吋證件照電子檔</strong>：近 6 個月正面半身彩色白底 JPG，建議 531×709 px 以上、不可過度修圖。</span>
            </label>
            <label class="checklist-item">
              <input type="checkbox" style="margin-top:3px" />
              <span><strong>有效證件</strong>：本國籍需備妥中華民國國民身分證正本（或效期內護照）。</span>
            </label>
            <label class="checklist-item">
              <input type="checkbox" style="margin-top:3px" />
              <span><strong>確認報名截止日與繳費</strong>：測驗服務專區線上報名完成後須於期限內完成繳費才算報名成功。</span>
            </label>
            <label class="checklist-item">
              <input type="checkbox" style="margin-top:3px" />
              <span><strong>核對英文拼音</strong>：證書上的英文姓名需與護照一致，避免日後申請學校或公司受阻。</span>
            </label>
          </div>
          <div style="padding:12px 14px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border);font-size:13px;color:var(--text-muted)">
            小提醒：敏感個資（如身分證字號）建議直接於多益官方網站輸入，不需保存在本 App 中，最安全放心。
          </div>
        </div>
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
      <div class="page-head">
        <div>
          <h1 class="page-title">帳號、同步 &amp; 錯題設定</h1>
          <p class="page-desc">建立雲端帳號跨裝置自動同步、一鍵分享給朋友，並集中消滅錯題</p>
        </div>
      </div>

      <!-- Cloud Account & Multi-Device Auto Sync -->
      <div class="card" style="margin-bottom:18px">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px">
          <div>
            <h2 style="margin:0;font-size:17px">雲端帳號與跨裝置自動同步</h2>
            <div style="font-size:13px;color:var(--text-muted);margin-top:2px">你和朋友都能各自建帳號，登入後手機、平板、電腦進度自動同步</div>
          </div>
          <span class="badge ${c.user ? 'badge-success' : c.configured ? 'badge-primary' : ''}">
            ${c.user ? '已登入雲端同步' : c.configured ? '雲端已就緒' : '尚未連接雲端伺服器'}
          </span>
        </div>

        ${c.user ? `
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:14px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);margin-bottom:12px">
            <div>
              <div style="font-weight:800;font-size:15.5px">${esc(s.settings.profileName || (c.user.user_metadata && c.user.user_metadata.display_name) || '已登入使用者')}</div>
              <div style="font-size:13px;color:var(--text-muted)">${esc(c.user.email || '')}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:4px">
                同步狀態：${esc(c.syncStatus.message || '自動同步已開啟')} · 最後同步：${lastSyncText}
              </div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px">
              <button class="btn-secondary btn-sm" id="cloud-pull-btn">從雲端拉取</button>
              <button class="btn-primary btn-sm" id="cloud-push-btn">立即上傳同步</button>
              <button class="btn-danger btn-sm" id="cloud-signout-btn">登出</button>
            </div>
          </div>
        ` : `
          <div class="tabs" style="margin-bottom:12px">
            <button class="tab-btn ${ui.authMode === 'signin' ? 'active' : ''}" data-auth-mode="signin">登入帳號</button>
            <button class="tab-btn ${ui.authMode === 'signup' ? 'active' : ''}" data-auth-mode="signup">建立新帳號</button>
          </div>
          <div class="grid-2" style="gap:10px;margin-bottom:10px">
            ${ui.authMode === 'signup' ? `
              <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
                使用者暱稱
                <input type="text" class="input" id="auth-name" value="${esc(s.settings.profileName || '')}" placeholder="例：Steve 或 朋友名字" />
              </label>
            ` : ''}
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
              Email 信箱
              <input type="email" class="input" id="auth-email" value="${esc((s.regProfile && s.regProfile.email) || '')}" placeholder="you@example.com" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:700">
              密碼（至少 6 碼）
              <input type="password" class="input" id="auth-password" placeholder="••••••••" />
            </label>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">
            <button class="btn-primary" id="auth-submit-btn" ${ui.authBusy ? 'disabled' : ''}>
              ${ui.authBusy ? '處理中…' : ui.authMode === 'signup' ? '註冊並開啟自動同步' : '登入並同步進度'}
            </button>
            ${!c.embedded ? `<button class="btn-ghost btn-sm" id="toggle-cloud-setup">${ui.showCloudSetup || !c.configured ? '收合雲端設定' : '雲端伺服器設定'}</button>` : ''}
          </div>
        `}

        ${(!c.embedded && (ui.showCloudSetup || !c.configured)) ? `
          <div style="margin-top:14px;padding:14px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border)">
            <div style="font-weight:800;font-size:14px;margin-bottom:6px">連接免費 Supabase 雲端資料庫（只需設一次）</div>
            <div style="font-size:12.5px;color:var(--text-muted);line-height:1.55;margin-bottom:10px">
              1. 到 <strong>supabase.com</strong> 免費建立專案 → 在 SQL Editor 貼上下方 SQL 按 Run。<br/>
              2. 到 Project Settings → API 複製 <strong>Project URL</strong> 與 <strong>anon public key</strong> 貼在下方（或把這兩個值貼給 AI 寫進程式碼，你跟朋友就完全不用手動填！）。
            </div>
            <div class="grid-2" style="gap:10px;margin-bottom:10px">
              <input type="url" class="input" id="sb-url" value="${esc(c.configUrl || '')}" placeholder="https://xxxx.supabase.co" />
              <input type="text" class="input" id="sb-key" placeholder="貼上 Supabase anon public key" />
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px">
              <button class="btn-primary btn-sm" id="save-cloud-cfg">儲存雲端連線</button>
              <button class="btn-secondary btn-sm" id="copy-sql-btn">複製建表 SQL</button>
              ${c.configured ? '<button class="btn-ghost btn-sm" id="clear-cloud-cfg">清除連線設定</button>' : ''}
            </div>
            <pre class="sql-box">${esc(cloud.SQL_SCHEMA)}</pre>
          </div>
        ` : ''}
      </div>

      <div class="grid-2" style="margin-bottom:18px">
        <div class="card">
          <h2 style="margin:0 0 12px;font-size:17px">考試目標與個人設定</h2>
          <div style="display:flex;flex-direction:column;gap:12px">
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13.5px;font-weight:700">
              暱稱（會自動帶入帳號與報名助手）
              <input type="text" class="input" id="set-name" value="${esc(s.settings.profileName || '')}" placeholder="例：Steve" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13.5px;font-weight:700">
              考試日期
              <input type="date" class="input" id="set-date" value="${esc(s.settings.examDate)}" />
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13.5px;font-weight:700">
              目標分數
              <select class="select" id="set-score">
                ${[600, 730, 800, 860, 900, 950].map((sc) => `<option value="${sc}" ${Number(s.settings.targetScore) === sc ? 'selected' : ''}>${sc} 分${sc >= 860 ? '（金色證書）' : ''}</option>`).join('')}
              </select>
            </label>
            <label style="display:flex;flex-direction:column;gap:4px;font-size:13.5px;font-weight:700">
              每日衝刺題數目標
              <input type="number" min="5" max="200" class="input" id="set-goal" value="${s.settings.dailyGoal}" />
            </label>
            <button class="btn-primary" id="save-settings">儲存設定</button>
          </div>
        </div>

        <div class="card">
          <h2 style="margin:0 0 12px;font-size:17px">免後台快速同步 &amp; 分享給朋友</h2>
          <p style="font-size:13.5px;color:var(--text-muted);margin:0 0 12px">
            即使還沒連接雲端資料庫，也能用「一鍵同步連結」把目前進度傳到另一台手機／電腦，或直接把 App 分享給朋友獨立使用！
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">
            <button class="btn-primary btn-sm" id="copy-sync-link">複製一鍵同步連結</button>
            <button class="btn-secondary btn-sm" id="share-app-btn">分享 App 給朋友</button>
            <button class="btn-ghost btn-sm" id="export-file">下載備份檔 (.json)</button>
            <button class="btn-ghost btn-sm" id="copy-sync">複製備份文字</button>
            <label class="btn-ghost btn-sm" style="cursor:pointer">
              匯入備份檔
              <input type="file" id="import-file" accept=".json" style="display:none" />
            </label>
          </div>
          <textarea class="textarea full-width" id="sync-textarea" rows="3" placeholder="在此貼上從另一台裝置複製的備份文字，再按「套用備份」..."></textarea>
          <div style="display:flex;justify-content:space-between;margin-top:8px;gap:8px">
            <button class="btn-primary btn-sm" id="apply-sync">套用備份文字</button>
            <button class="btn-danger btn-sm" id="reset-all">重置所有紀錄</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px">
        <h2 style="margin:0 0 12px;font-size:17px">錯題本 (${mistakes.length} 題)</h2>
        ${!mistakes.length
          ? '<div style="color:var(--text-muted);font-size:14px">目前沒有積壓錯題，練習文法、聽力、閱讀或模考時答錯的題目會自動收錄在這裡。</div>'
          : `<div style="display:flex;flex-direction:column;gap:12px">
              ${mistakes.map((m) => `
                <div style="padding:14px;border:1px solid var(--border);border-radius:12px;background:var(--surface-2)">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                    <span class="badge badge-danger">${esc(m.section)}</span>
                    <button class="btn-success btn-sm" data-clear-mistake="${esc(m.id)}">✅ 標記已學會</button>
                  </div>
                  ${m.payload ? `
                    <div style="font-weight:700;margin-bottom:4px">${esc(m.payload.stem)}</div>
                    <div style="font-size:13.5px;color:var(--success);font-weight:700;margin-bottom:4px">正解：${'ABCD'[m.payload.answer]}. ${esc(m.payload.options[m.payload.answer])}</div>
                    <div style="font-size:13px;color:var(--text-muted)">${esc(m.payload.explanation)}</div>
                  ` : `<div>${esc(m.label)}</div>`}
                </div>
              `).join('')}
            </div>`
        }
      </div>

      <div class="card">
        <h2 style="margin:0 0 12px;font-size:17px">⭐ 星號收藏單字 (${starredWords.length} 字)</h2>
        ${!starredWords.length
          ? '<div style="color:var(--text-muted);font-size:14px">尚未收藏單字，在單字閃卡按右上角星星即可加入重點複習清單。</div>'
          : `<div class="vocab-list-grid">
              ${starredWords.map((w) => `
                <div class="vocab-mini">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <strong>${esc(w.word)} <span style="font-size:12px;color:var(--text-muted)">${esc(w.pos)}</span></strong>
                    <button class="icon-btn" style="width:30px;height:30px" data-speak="${esc(w.word)}">🔊</button>
                  </div>
                  <div style="color:var(--primary);font-weight:700;font-size:14px">${esc(w.meaning)}</div>
                  <div style="font-size:12.5px;color:var(--text-muted)">${esc(w.example)}</div>
                </div>
              `).join('')}
            </div>`
        }
      </div>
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
      case 'register': container.innerHTML = renderRegister(); break;
      case 'review': container.innerHTML = renderReview(); break;
    }
    updateChrome();
  }

  function bindGlobalEvents() {
    document.addEventListener('click', (e) => {
      const t = e.target;

      // Navigation & Back button
      if (t.closest('#topbar-back-btn')) { goBack(false); return; }

      const navBtn = t.closest('[data-view]');
      if (navBtn) { navigate(navBtn.dataset.view); return; }

      const jumpBtn = t.closest('[data-jump]');
      if (jumpBtn) { navigate(jumpBtn.dataset.jump); return; }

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

      // Vocab controls
      const vmode = t.closest('[data-vmode]');
      if (vmode) {
        ui.vocabMode = vmode.dataset.vmode;
        ui.vocabFlipped = false;
        ui.vocabQuiz = null;
        ui.dictationChecked = false;
        ui.dictationInput = '';
        render();
        return;
      }
      const vcat = t.closest('[data-vcat]');
      if (vcat) { ui.vocabCat = vcat.dataset.vcat; ui.vocabIndex = 0; ui.vocabFlipped = false; ui.vocabQuiz = null; render(); return; }
      const vfil = t.closest('[data-vfil]');
      if (vfil) { ui.vocabFilter = vfil.dataset.vfil; ui.vocabIndex = 0; ui.vocabFlipped = false; ui.vocabQuiz = null; render(); return; }
      if (t.closest('#vocab-reset-filter')) { ui.vocabCat = '全部'; ui.vocabFilter = 'all'; ui.vocabSearch = ''; render(); return; }

      if (t.closest('#fc-card') || t.closest('#fc-flip')) { ui.vocabFlipped = !ui.vocabFlipped; render(); return; }
      if (t.closest('#fc-prev')) {
        const len = getFilteredVocab().length;
        ui.vocabIndex = (ui.vocabIndex - 1 + len) % len;
        ui.vocabFlipped = false;
        render();
        return;
      }
      if (t.closest('#fc-next')) {
        const len = getFilteredVocab().length;
        ui.vocabIndex = (ui.vocabIndex + 1) % len;
        ui.vocabFlipped = false;
        render();
        return;
      }
      const srsBtn = t.closest('[data-srs]');
      if (srsBtn) {
        const list = getFilteredVocab();
        const item = list[ui.vocabIndex];
        if (item) {
          store.setVocabLevel(item.id, Number(srsBtn.dataset.srs));
          ui.vocabIndex = (ui.vocabIndex + 1) % list.length;
          ui.vocabFlipped = false;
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
        render();
        return;
      }

      // Grammar controls
      const gpart = t.closest('[data-gpart]');
      if (gpart) { ui.grammarPart = gpart.dataset.gpart; render(); return; }
      const gtopic = t.closest('[data-gtopic]');
      if (gtopic) { ui.grammarTopic = gtopic.dataset.gtopic; ui.p5Index = 0; ui.p5Selected = null; render(); return; }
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
        render();
        return;
      }
      if (t.closest('#p5-prev')) { const len = getFilteredP5().length; ui.p5Index = (ui.p5Index - 1 + len) % len; ui.p5Selected = null; render(); return; }
      if (t.closest('#p5-next')) { const len = getFilteredP5().length; ui.p5Index = (ui.p5Index + 1) % len; ui.p5Selected = null; render(); return; }

      const p6Idx = t.closest('[data-p6-idx]');
      if (p6Idx) { ui.p6Index = Number(p6Idx.dataset.p6Idx); ui.p6Answers = {}; ui.p6Submitted = false; render(); return; }
      const p6Opt = t.closest('[data-p6-q]');
      if (p6Opt && !ui.p6Submitted) {
        ui.p6Answers[Number(p6Opt.dataset.p6Q)] = Number(p6Opt.dataset.p6O);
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
        render();
        return;
      }
      if (t.closest('#p6-reset')) { ui.p6Answers = {}; ui.p6Submitted = false; render(); return; }

      // Listening controls
      const lpart = t.closest('[data-lpart]');
      if (lpart) {
        speech.stop(); ui.isPlayingAudio = false; ui.speakingLine = -1; ui.showScript = false;
        ui.listenPart = lpart.dataset.lpart;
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
        render();
        return;
      }
      if (t.closest('#l1-prev')) { speech.stop(); ui.isPlayingAudio = false; ui.l1Index = (ui.l1Index - 1 + T.LISTENING_PART1.length) % T.LISTENING_PART1.length; ui.l1Selected = null; ui.showScript = false; render(); return; }
      if (t.closest('#l1-next')) { speech.stop(); ui.isPlayingAudio = false; ui.l1Index = (ui.l1Index + 1) % T.LISTENING_PART1.length; ui.l1Selected = null; ui.showScript = false; render(); return; }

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
        render();
        return;
      }
      if (t.closest('#l2-prev')) { speech.stop(); ui.isPlayingAudio = false; ui.l2Index = (ui.l2Index - 1 + T.LISTENING_PART2.length) % T.LISTENING_PART2.length; ui.l2Selected = null; ui.showScript = false; render(); return; }
      if (t.closest('#l2-next')) { speech.stop(); ui.isPlayingAudio = false; ui.l2Index = (ui.l2Index + 1) % T.LISTENING_PART2.length; ui.l2Selected = null; ui.showScript = false; render(); return; }

      const l34Idx = t.closest('[data-l34-idx]');
      if (l34Idx) {
        speech.stop(); ui.isPlayingAudio = false; ui.speakingLine = -1; ui.showScript = false;
        const n = Number(l34Idx.dataset.l34Idx);
        if (ui.listenPart === 'part3') { ui.l3Index = n; ui.l3Answers = {}; ui.l3Submitted = false; }
        else { ui.l4Index = n; ui.l4Answers = {}; ui.l4Submitted = false; }
        render();
        return;
      }
      const l34Opt = t.closest('[data-l34-q]');
      if (l34Opt) {
        const isP3 = ui.listenPart === 'part3';
        if ((isP3 && ui.l3Submitted) || (!isP3 && ui.l4Submitted)) return;
        const target = isP3 ? ui.l3Answers : ui.l4Answers;
        target[Number(l34Opt.dataset.l34Q)] = Number(l34Opt.dataset.l34O);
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
        render();
        return;
      }
      if (t.closest('#l34-reset')) {
        if (ui.listenPart === 'part3') { ui.l3Answers = {}; ui.l3Submitted = false; }
        else { ui.l4Answers = {}; ui.l4Submitted = false; }
        ui.showScript = false;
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
      if (rIdx) { ui.rIndex = Number(rIdx.dataset.rIdx); ui.rAnswers = {}; ui.rSubmitted = false; render(); return; }
      const rOpt = t.closest('[data-r-q]');
      if (rOpt && !ui.rSubmitted) { ui.rAnswers[Number(rOpt.dataset.rQ)] = Number(rOpt.dataset.rO); render(); return; }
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
        render();
        return;
      }
      if (t.closest('#r-reset')) { ui.rAnswers = {}; ui.rSubmitted = false; render(); return; }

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
        cloud.pullProgress().then(() => { applyTheme(); toast('已從雲端更新最新進度'); render(); }).catch((e) => toast(e.message));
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
        ui.vocabIndex = 0;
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
        toast(`已切換口音：${accentLabel(e.target.value)}`);
      } else if (e.target.id === 'rate-select') {
        store.updateSettings({ speechRate: Number(e.target.value) });
        toast(`已切換語速：${e.target.value}x`);
      } else if (e.target.id === 'import-file' && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = () => {
          try {
            store.importJSON(reader.result);
            applyTheme();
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
    bindGlobalEvents();
    bindSwipeBack();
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
      cloud.pullProgress().then(() => { applyTheme(); render(); }).catch(() => {});
    }

    // Register Service Worker when served over HTTP(S)
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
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
