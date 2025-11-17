// src/hooks/useAnimeApi.js
const API_BASE = "https://api.jikan.moe/v4";

const IN_MEMORY_CACHE = new Map(); // key -> { payload, expiresAt }
const INFLIGHT = new Map(); // url -> Promise

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchWithRetry(url, { retries = 3, backoffBase = 500 } = {}) {
  // coalesce concurrent identical requests
  if (INFLIGHT.has(url)) return INFLIGHT.get(url);

  const p = (async () => {
    let attempt = 0;
    while (true) {
      let res;
      try {
        res = await fetch(url);
      } catch (networkErr) {
        // network-level error (no response)
        attempt++;
        if (attempt > retries) throw networkErr;
        await sleep(backoffBase * Math.pow(2, attempt - 1));
        continue;
      }

      if (res.status === 429) {
        // Create an error that callers can detect
        const err = new Error("Too Many Requests");
        err.is429 = true;
        err.status = 429;
        attempt++;
        if (attempt <= retries) {
          const wait = backoffBase * Math.pow(2, attempt - 1);
          await sleep(wait);
          continue;
        } else {
          throw err;
        }
      }

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        const err = new Error(`HTTP ${res.status} ${txt}`);
        err.status = res.status;
        throw err;
      }

      const json = await res.json().catch(() => ({}));
      return json;
    }
  })();

  INFLIGHT.set(url, p);
  try {
    return await p;
  } finally {
    INFLIGHT.delete(url);
  }
}

/**
 * Unified fetchJson with cache + retry + shape handling.
 * - path: string path that will be appended to API_BASE (or can be full URL)
 * - options.ttlMs: cache TTL in ms (default 2 minutes)
 * - options.expectArray: if true, returns json.data (array) like original behaviour; otherwise returns json.data or json (object)
 */
async function fetchJson(pathOrUrl, label = "", { ttlMs = 1000 * 60 * 2, expectArray = true } = {}) {
  const url = pathOrUrl.startsWith("http") ? pathOrUrl : `${API_BASE}${pathOrUrl}`;
  const key = `${url}`;

  // 1) memory cache
  if (IN_MEMORY_CACHE.has(key)) {
    const entry = IN_MEMORY_CACHE.get(key);
    if (Date.now() < entry.expiresAt) {
      return entry.payload;
    } else {
      IN_MEMORY_CACHE.delete(key);
    }
  }

  // 2) localStorage cache (best-effort)
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Date.now() < parsed.expiresAt) {
        IN_MEMORY_CACHE.set(key, parsed);
        return parsed.payload;
      } else {
        localStorage.removeItem(key);
      }
    }
  } catch (e) {
    // ignore (private mode or SSR)
  }

  // 3) fetch with retry
  const json = await fetchWithRetry(url, { retries: 3, backoffBase: 600 }).catch((err) => {
    // bubble up with label info
    console.error("API error", label || url, err);
    throw err;
  });

  // Determine payload shape
  const payload = (() => {
    if (expectArray) {
      // original code returned `data` or []
      const data = Array.isArray(json?.data) ? json.data : [];
      if (!Array.isArray(json?.data) && !String(label).includes("/anime/")) {
        // keep the original warning behavior (best-effort)
        console.warn("Unexpected data shape for", label || url, json);
      }
      return data;
    } else {
      // return full object (json.data when available)
      return json?.data ?? json;
    }
  })();

  // store cache
  const entry = { payload, expiresAt: Date.now() + ttlMs };
  IN_MEMORY_CACHE.set(key, entry);
  try {
    localStorage.setItem(key, JSON.stringify(entry));
  } catch (e) {
    // ignore storage errors
  }

  return payload;
}

/* ---------- Exports (same names as before) ---------- */

export async function getSeasonNow(limit = 12) {
  const all = await fetchJson("/seasons/now", "season now", { ttlMs: 1000 * 60 * 5, expectArray: true });
  return all.slice(0, limit);
}

export async function getTopAnime(limit = 12) {
  return fetchJson(`/top/anime?limit=${limit}`, "top anime", { ttlMs: 1000 * 60 * 2, expectArray: true });
}

export async function getTopAiring(limit = 10) {
  return fetchJson(`/top/anime?filter=airing&limit=${limit}`, "top airing", { ttlMs: 1000 * 60 * 2, expectArray: true });
}

export async function getTopUpcoming(limit = 10) {
  return fetchJson(`/top/anime?filter=upcoming&limit=${limit}`, "top upcoming", { ttlMs: 1000 * 60 * 2, expectArray: true });
}

export async function searchAnime(query, limit = 24) {
  const q = encodeURIComponent(query);
  return fetchJson(`/anime?q=${q}&order_by=score&sort=desc&limit=${limit}`, "search", { ttlMs: 1000 * 60 * 2, expectArray: true });
}

export async function getAnimeDetails(id) {
  // details endpoint returns a single object; keep previous behaviour of returning json.data
  return fetchJson(`${API_BASE}/anime/${id}/full`, "anime details", { ttlMs: 1000 * 60 * 5, expectArray: false });
}
