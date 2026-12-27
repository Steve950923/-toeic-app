window.TOEIC = window.TOEIC || {};

// Zero-Dependency Cloud Account & Cross-Device Sync Engine
// Supports Supabase Auth + PostgREST auto-sync AND serverless #sync= instant transfer links
(function () {
  // Embedded public Supabase Project URL & Publishable Key (protected by Row Level Security)
  const EMBEDDED_CONFIG = {
    url: 'https://ljwlqcaboerfqtiiwvmo.supabase.co',
    anonKey: 'sb_publishable_EJ-TL8ztf2eYgQ5FsX5KYA_fL-qcPlm'
  };

  const CFG_KEY = 'toeic_cloud_cfg_v1';
  const SESSION_KEY = 'toeic_cloud_session_v1';

  let syncTimer = null;
  let syncStatus = { state: 'idle', message: '', lastSyncedAt: null };
  const listeners = new Set();

  function emit() {
    listeners.forEach((fn) => fn(getSummary()));
  }

  function loadConfig() {
    if (EMBEDDED_CONFIG.url && EMBEDDED_CONFIG.anonKey) {
      return { url: EMBEDDED_CONFIG.url.replace(/\/+$/, ''), anonKey: EMBEDDED_CONFIG.anonKey, embedded: true };
    }
    try {
      const raw = localStorage.getItem(CFG_KEY);
      if (!raw) return { url: '', anonKey: '', embedded: false };
      const parsed = JSON.parse(raw);
      return {
        url: String(parsed.url || '').trim().replace(/\/+$/, ''),
        anonKey: String(parsed.anonKey || '').trim(),
        embedded: false
      };
    } catch (e) {
      return { url: '', anonKey: '', embedded: false };
    }
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  let config = loadConfig();
  let session = loadSession();

  function saveSession(next) {
    session = next;
    try {
      if (next) localStorage.setItem(SESSION_KEY, JSON.stringify(next));
      else localStorage.removeItem(SESSION_KEY);
    } catch (e) {
      // ignore
    }
    emit();
  }

  function isConfigured() {
    return !!(config.url && config.anonKey);
  }

  function getUser() {
    return session && session.user ? session.user : null;
  }

  function getSummary() {
    return {
      configured: isConfigured(),
      embedded: !!config.embedded,
      configUrl: config.url,
      user: getUser(),
      syncStatus: { ...syncStatus }
    };
  }

  async function apiFetch(path, opts = {}) {
    if (!isConfigured()) throw new Error('尚未設定雲端伺服器（Supabase URL 與 Anon Key）');
    const headers = {
      apikey: config.anonKey,
      'Content-Type': 'application/json',
      ...(opts.headers || {})
    };
    if (opts.auth && session && session.access_token) {
      headers.Authorization = `Bearer ${session.access_token}`;
    }
    const res = await fetch(`${config.url}${path}`, {
      method: opts.method || 'GET',
      headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch (e) { data = { message: text }; }
    if (!res.ok) {
      const msg = (data && (data.error_description || data.msg || data.message || data.error)) || `HTTP ${res.status}`;
      const err = new Error(msg);
      err.status = res.status;
      throw err;
    }
    return data;
  }

  async function refreshIfNeeded() {
    if (!session || !session.refresh_token) return false;
    const nowSec = Math.floor(Date.now() / 1000);
    if (session.expires_at && session.expires_at - nowSec > 90) return true;
    try {
      const data = await apiFetch('/auth/v1/token?grant_type=refresh_token', {
        method: 'POST',
        body: { refresh_token: session.refresh_token }
      });
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token || session.refresh_token,
        expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
        user: data.user || session.user
      });
      return true;
    } catch (e) {
      saveSession(null);
      return false;
    }
  }

  async function pullProgress() {
    if (!isConfigured() || !session || !session.user) return false;
    await refreshIfNeeded();
    if (!session || !session.user) return false;
    syncStatus = { ...syncStatus, state: 'syncing', message: '正在從雲端同步…' };
    emit();
    try {
      const uid = encodeURIComponent(session.user.id);
      const rows = await apiFetch(`/rest/v1/user_progress?user_id=eq.${uid}&select=*`, { auth: true });
      if (Array.isArray(rows) && rows.length && rows[0].state) {
        window.TOEIC.store.applyCloudState(rows[0].state);
      } else {
        // First time on cloud for this user -> upload current local progress
        await pushProgress();
        return true;
      }
      syncStatus = { state: 'ok', message: '已與雲端同步', lastSyncedAt: Date.now() };
      emit();
      return true;
    } catch (e) {
      syncStatus = { ...syncStatus, state: 'error', message: `同步失敗：${e.message}` };
      emit();
      throw e;
    }
  }

  async function pushProgress() {
    if (!isConfigured() || !session || !session.user) return false;
    await refreshIfNeeded();
    if (!session || !session.user) return false;
    syncStatus = { ...syncStatus, state: 'syncing', message: '正在上傳進度…' };
    emit();
    try {
      const payload = window.TOEIC.store.getSyncPayload();
      const displayName =
        (payload.settings && payload.settings.profileName) ||
        (session.user.user_metadata && session.user.user_metadata.display_name) ||
        (session.user.email ? session.user.email.split('@')[0] : '');
      await apiFetch('/rest/v1/user_progress?on_conflict=user_id', {
        method: 'POST',
        auth: true,
        headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
        body: {
          user_id: session.user.id,
          email: session.user.email || '',
          display_name: displayName,
          state: payload,
          updated_at: new Date().toISOString()
        }
      });
      syncStatus = { state: 'ok', message: '雲端已儲存', lastSyncedAt: Date.now() };
      emit();
      return true;
    } catch (e) {
      syncStatus = { ...syncStatus, state: 'error', message: `上傳失敗：${e.message}` };
      emit();
      return false;
    }
  }

  function scheduleAutoPush() {
    if (!isConfigured() || !session || !session.user) return;
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      pushProgress().catch(() => {});
    }, 1600);
  }

  // Serverless Instant Sync Link helpers (works even without Supabase!)
  function toBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(b64) {
    const padded = b64.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((b64.length + 3) % 4);
    const bin = atob(padded);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  const SQL_SCHEMA = `create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

create policy "Users manage own progress"
  on public.user_progress
  for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);`;

  window.TOEIC.cloud = {
    SQL_SCHEMA,
    getSummary,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    saveConfig(url, anonKey) {
      const cleanUrl = String(url || '').trim().replace(/\/+$/, '');
      const cleanKey = String(anonKey || '').trim();
      if (!cleanUrl || !cleanKey) throw new Error('請完整填寫 Project URL 與 Anon Key');
      if (!/^https:\/\/.+\.supabase\.co$/i.test(cleanUrl) && !/^https?:\/\//i.test(cleanUrl)) {
        throw new Error('Project URL 需為 https:// 開頭的網址');
      }
      config = { url: cleanUrl, anonKey: cleanKey, embedded: false };
      localStorage.setItem(CFG_KEY, JSON.stringify({ url: cleanUrl, anonKey: cleanKey }));
      emit();
    },
    clearConfig() {
      localStorage.removeItem(CFG_KEY);
      saveSession(null);
      config = loadConfig();
      emit();
    },
    async signUp(email, password, displayName) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!cleanEmail || !password || password.length < 6) {
        throw new Error('請輸入有效 Email 與至少 6 碼密碼');
      }
      const data = await apiFetch('/auth/v1/signup', {
        method: 'POST',
        body: {
          email: cleanEmail,
          password,
          data: { display_name: String(displayName || '').trim() || cleanEmail.split('@')[0] }
        }
      });
      if (data.access_token && data.user) {
        saveSession({
          access_token: data.access_token,
          refresh_token: data.refresh_token,
          expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
          user: data.user
        });
        // Autofill known profile info in App
        const store = window.TOEIC.store;
        if (displayName) store.updateSettings({ profileName: String(displayName).trim() });
        const reg = store.get().regProfile || {};
        if (!reg.email) store.updateRegProfile({ email: cleanEmail });
        await pushProgress();
        return { signedIn: true };
      }
      return { signedIn: false, needsEmailConfirm: true };
    },
    async signIn(email, password) {
      const cleanEmail = String(email || '').trim().toLowerCase();
      if (!cleanEmail || !password) throw new Error('請輸入 Email 與密碼');
      const data = await apiFetch('/auth/v1/token?grant_type=password', {
        method: 'POST',
        body: { email: cleanEmail, password }
      });
      saveSession({
        access_token: data.access_token,
        refresh_token: data.refresh_token,
        expires_at: Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
        user: data.user
      });
      await pullProgress();
      const store = window.TOEIC.store;
      const reg = store.get().regProfile || {};
      if (!reg.email) store.updateRegProfile({ email: cleanEmail });
      return { signedIn: true };
    },
    signOut() {
      syncStatus = { state: 'idle', message: '', lastSyncedAt: null };
      saveSession(null);
    },
    pullProgress,
    pushProgress,
    scheduleAutoPush,
    createSyncLink() {
      const payload = window.TOEIC.store.getSyncPayload();
      const encoded = toBase64Url(JSON.stringify(payload));
      const base = `${location.origin}${location.pathname}`;
      return `${base}#sync=${encoded}`;
    },
    consumeIncomingSyncLink() {
      if (!location.hash || !location.hash.startsWith('#sync=')) return null;
      const raw = location.hash.slice(6);
      try {
        const json = fromBase64Url(raw);
        const parsed = JSON.parse(json);
        if (!parsed || typeof parsed !== 'object' || !parsed.settings) return null;
        history.replaceState(null, '', `${location.pathname}${location.search}`);
        return parsed;
      } catch (e) {
        return null;
      }
    }
  };
})();
