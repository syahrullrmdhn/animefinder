const API_BASE = "https://api.jikan.moe/v4";

async function fetchJson(url, label = "") {
  const res = await fetch(url);
  if (!res.ok) {
    console.error("API error", label || url, res.status);
    throw new Error(`HTTP ${res.status}`);
  }
  const json = await res.json();
  const data = json.data || [];
  if (!Array.isArray(data) && !label.includes("/anime/")) {
    console.warn("Unexpected data shape for", label || url, json);
  }
  return data;
}

export async function getSeasonNow(limit = 12) {
  const all = await fetchJson(`${API_BASE}/seasons/now`, "season now");
  return all.slice(0, limit);
}

export async function getTopAnime(limit = 12) {
  return fetchJson(`${API_BASE}/top/anime?limit=${limit}`, "top anime");
}

export async function getTopAiring(limit = 10) {
  return fetchJson(
    `${API_BASE}/top/anime?filter=airing&limit=${limit}`,
    "top airing"
  );
}

export async function getTopUpcoming(limit = 10) {
  return fetchJson(
    `${API_BASE}/top/anime?filter=upcoming&limit=${limit}`,
    "top upcoming"
  );
}

export async function searchAnime(query, limit = 24) {
  const q = encodeURIComponent(query);
  return fetchJson(
    `${API_BASE}/anime?q=${q}&order_by=score&sort=desc&limit=${limit}`,
    "search"
  );
}

export async function getAnimeDetails(id) {
  const res = await fetch(`${API_BASE}/anime/${id}/full`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  return json.data;
}
