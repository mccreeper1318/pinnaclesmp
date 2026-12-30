(function(){
  /*
   * Live status service.
   *
   * The dedicated Pinnacle endpoint is always tried first. Until that HTTPS
   * endpoint is exposed, the site uses mcstatus.io as the fast primary
   * Minecraft ping and mcsrvstat.us as a secondary fallback.
   */
  const DIRECT_STATUS_API = 'https://status.pinnaclesmp.org/api/status';
  const MCSTATUS_API = 'https://api.mcstatus.io/v2/status/java/pinnaclesmp.mcserv.fun?query=false&timeout=2.5';
  const MCSRVSTAT_API = 'https://api.mcsrvstat.us/3/pinnaclesmp.mcserv.fun';
  const DEFAULT_VERSION = 'Paper 26.4.1';
  const CACHE_KEY = 'pinnacle-live-status-v2';
  const LAST_ONLINE_KEY = 'pinnacle-last-confirmed-online-v2';
  const CACHE_TTL = 8000;
  const ONLINE_GRACE = 75000;
  let inFlight = null;

  const normalizePlayers = value => {
    if (!value) return [];
    const list = Array.isArray(value) ? value : (typeof value === 'object' ? Object.values(value) : []);
    return list.map(player => {
      if (typeof player === 'string') return player;
      return player?.name_clean || player?.name_raw || player?.name || null;
    }).filter(Boolean);
  };

  const formatVersion = value => {
    const text = String(value || '').trim();
    if (!text) return DEFAULT_VERSION;
    if (/^paper\b/i.test(text)) return text.replace(/^paper/i, 'Paper');
    const release = text.match(/\b26\.\d+(?:\.\d+)?\b/);
    if (release) return `Paper ${release[0]}`;
    if (/^\d+(?:\.\d+)+$/.test(text)) return `Paper ${text}`;
    return text;
  };

  const unavailable = () => ({
    available: false,
    online: false,
    playersOnline: 0,
    playersMax: 20,
    onlinePlayers: [],
    version: DEFAULT_VERSION,
    source: 'none'
  });

  function readCache(){
    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      return cached && Date.now() - cached.savedAt <= CACHE_TTL ? cached.status : null;
    } catch { return null; }
  }

  function writeCache(status){
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ savedAt: Date.now(), status })); } catch {}
    if (status.online) {
      try { localStorage.setItem(LAST_ONLINE_KEY, JSON.stringify({ savedAt: Date.now(), status })); } catch {}
    }
  }

  function applyOnlineGrace(status){
    if (status.online) return status;
    try {
      const previous = JSON.parse(localStorage.getItem(LAST_ONLINE_KEY) || 'null');
      if (previous?.status?.online && Date.now() - previous.savedAt <= ONLINE_GRACE) {
        return { ...previous.status, available: true, stale: true, source: `${previous.status.source || 'cached'}-grace` };
      }
    } catch {}
    return status;
  }

  async function getJson(url, timeoutMs){
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, { cache: 'no-store', signal: controller.signal, mode: 'cors' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchDirect(){
    const data = await getJson(`${DIRECT_STATUS_API}?t=${Date.now()}`, 1800);
    const updated = Date.parse(data.updatedAt || data.time || data.timestamp || '');
    if (Number.isFinite(updated) && Date.now() - updated > 45000) throw new Error('Direct status is stale');
    return {
      available: true,
      online: Boolean(data.online),
      playersOnline: Number(data.playersOnline ?? data.players?.online ?? 0),
      playersMax: Number(data.playersMax ?? data.players?.max ?? 20),
      onlinePlayers: normalizePlayers(data.onlinePlayers ?? data.players?.list ?? data.players),
      version: formatVersion(data.version),
      source: 'pinnacle-direct'
    };
  }

  async function fetchMcstatus(){
    const data = await getJson(`${MCSTATUS_API}&t=${Date.now()}`, 3800);
    return {
      available: true,
      online: Boolean(data.online),
      playersOnline: Number(data.players?.online ?? 0),
      playersMax: Number(data.players?.max ?? 20),
      onlinePlayers: normalizePlayers(data.players?.list),
      version: formatVersion(data.version?.name_clean || data.version?.name_raw || data.version?.name || data.software),
      source: 'mcstatus.io'
    };
  }

  async function fetchMcsrvstat(){
    const data = await getJson(`${MCSRVSTAT_API}?t=${Date.now()}`, 5500);
    return {
      available: true,
      online: Boolean(data.online),
      playersOnline: Number(data.players?.online ?? 0),
      playersMax: Number(data.players?.max ?? 20),
      onlinePlayers: normalizePlayers(data.players?.list),
      version: formatVersion(data.version || data.protocol?.name),
      source: 'mcsrvstat.us'
    };
  }

  async function requestStatus(){
    const checks = [fetchDirect(), fetchMcstatus(), fetchMcsrvstat()]
      .map(promise => promise.then(status => ({ status })).catch(error => ({ error })));

    return await new Promise(resolve => {
      let finished = 0;
      let bestOffline = null;
      let resolved = false;

      checks.forEach(check => check.then(result => {
        finished += 1;
        if (!resolved && result.status?.online) {
          resolved = true;
          resolve(result.status);
          return;
        }
        if (result.status?.available && !bestOffline) bestOffline = result.status;
        if (!resolved && finished === checks.length) {
          resolved = true;
          resolve(bestOffline || unavailable());
        }
      }));
    });
  }

  async function fetchServerStatus({ force = false } = {}){
    const cached = force ? null : readCache();
    if (cached) return cached;
    if (!inFlight) {
      inFlight = requestStatus()
        .then(applyOnlineGrace)
        .then(status => { writeCache(status); return status; })
        .catch(() => applyOnlineGrace(readCache() || unavailable()))
        .finally(() => { inFlight = null; });
    }
    return inFlight;
  }

  window.PinnacleServerStatus = { fetchServerStatus };


  const badge = document.createElement('div');
  badge.className = 'live';
  badge.setAttribute('role', 'status');
  badge.textContent = 'Checking server status…';
  document.querySelector('main .lead')?.after(badge);

  async function refresh() {
    if (document.hidden) return;
    const data = await fetchServerStatus();
    const online = data.available && data.online;
    badge.dataset.state = !data.available ? 'unknown' : online ? 'up' : 'down';
    badge.textContent = !data.available ? 'Live player count unavailable'
      : !online ? 'Server offline'
      : 'Server online · ' + data.playersOnline + ' / ' + data.playersMax + ' players'
        + (data.stale ? ' (last known)' : '');
    if (typeof memberProfiles !== 'undefined') {
      memberProfiles.status(data.available && !data.stale ? data : null);
    }
  }
  refresh();
  window.setInterval(refresh, 15000);
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('focus', refresh);
})();
