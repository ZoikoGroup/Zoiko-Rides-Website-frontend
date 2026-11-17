/**
 * Live data sources for Rykko (server only).
 *
 * URLs listed in lib/rykko/live-sources.json (and/or the RYKKO_LIVE_SOURCES env var, comma
 * separated) are fetched on the server, turned into quotable passages and refreshed every
 * `refreshMinutes`. Rykko quotes them word for word with a link, under the same rules as the
 * website index. Only operator-listed URLs are ever fetched; nothing a visitor types is.
 *
 * Fetching never blocks an answer: stale data is served while a refresh runs in the background
 * (results are cached in .next/cache/rykko-live.json so they survive restarts).
 */
import fs from "node:fs";
import path from "node:path";
import { htmlToChunks, type PageChunk } from "./html-text";
import type { Passage } from "./retrieval";

type LiveUrl = { url: string; label?: string };
type LivePage = { url: string; label: string; ok: boolean; error?: string; fetchedAt: number; chunks: PageChunk[] };
type LiveCache = { fetchedAt: number; pages: LivePage[] };

const CONFIG_FILE = path.join(process.cwd(), "lib", "rykko", "live-sources.json");
const CACHE_FILE = path.join(process.cwd(), ".next", "cache", "rykko-live.json");
const FETCH_TIMEOUT_MS = 10_000;
const MAX_BYTES = 2_000_000;
const MAX_URLS = 50;

/** Blocks local/private addresses so a mis-typed config can't make the server fetch internal hosts. */
export function isAllowedUrl(raw: string): boolean {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return false;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return false;
  const h = u.hostname.toLowerCase();
  if (h === "localhost" || h.endsWith(".local") || h.endsWith(".internal") || h === "::1" || h === "[::1]") return false;
  if (/^(127\.|10\.|0\.|169\.254\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(h)) return false;
  return true;
}

export function liveConfig(): { urls: LiveUrl[]; refreshMs: number } {
  let file: { refreshMinutes?: number; urls?: LiveUrl[] } = {};
  try {
    file = JSON.parse(fs.readFileSync(CONFIG_FILE, "utf8"));
  } catch {
    /* no config: env only */
  }
  const fromEnv = (process.env.RYKKO_LIVE_SOURCES ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .map((url) => ({ url }));
  const seen = new Set<string>();
  const urls = [...(file.urls ?? []), ...fromEnv]
    .filter((u) => u && typeof u.url === "string" && isAllowedUrl(u.url) && !seen.has(u.url) && seen.add(u.url))
    .slice(0, MAX_URLS);
  const minutes = Math.max(15, Number(file.refreshMinutes) || 360);
  return { urls, refreshMs: minutes * 60_000 };
}

let cache: LiveCache | null = null;
let version = 0;
let refreshing: Promise<void> | null = null;

function readCacheFile(): LiveCache | null {
  try {
    return JSON.parse(fs.readFileSync(CACHE_FILE, "utf8")) as LiveCache;
  } catch {
    return null;
  }
}

function writeCacheFile(c: LiveCache) {
  try {
    fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });
    fs.writeFileSync(CACHE_FILE, JSON.stringify(c));
  } catch {
    /* read-only disk: keep it in memory only */
  }
}

async function fetchPage({ url, label }: LiveUrl): Promise<LivePage> {
  const base = { url, label: label ?? "", fetchedAt: Date.now() };
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "RykkoHelpIndexer/1.0", Accept: "text/html,text/plain;q=0.9" },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      redirect: "follow",
    });
    if (!res.ok) return { ...base, ok: false, error: `HTTP ${res.status}`, chunks: [] };
    const type = res.headers.get("content-type") ?? "";
    if (!/text\/(html|plain)/i.test(type)) return { ...base, ok: false, error: `unsupported type ${type}`, chunks: [] };
    const body = (await res.text()).slice(0, MAX_BYTES);
    const chunks = /html/i.test(type)
      ? htmlToChunks(body, label ?? url)
      : htmlToChunks(`<main>${body.replace(/\n{2,}/g, "</p><p>")}</main>`, label ?? url);
    return { ...base, label: label || chunks[0]?.title || url, ok: true, chunks };
  } catch (error) {
    return { ...base, ok: false, error: error instanceof Error ? error.message : "fetch failed", chunks: [] };
  }
}

/** Fetches every configured URL; keeps the previous copy of any page that fails this time. */
export async function refreshLive(): Promise<void> {
  const { urls } = liveConfig();
  const previous = new Map((cache?.pages ?? []).map((p) => [p.url, p]));
  const pages = await Promise.all(urls.map(fetchPage));
  const merged = pages.map((p) => {
    const old = previous.get(p.url);
    return !p.ok && old?.ok ? { ...old, error: `${p.error} (kept previous copy)` } : p;
  });
  for (const p of merged) if (!p.ok) console.warn(`[rykko] live source failed: ${p.url} — ${p.error}`);
  cache = { fetchedAt: Date.now(), pages: merged };
  version += 1;
  writeCacheFile(cache);
}

function hash(s: string): string {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

/**
 * Current live passages (never waits for the network). Starts a background refresh when the
 * data is missing or older than refreshMinutes. `version` changes whenever new data arrives.
 */
export function livePassages(): { passages: Passage[]; version: number } {
  const { urls, refreshMs } = liveConfig();
  if (urls.length === 0) return { passages: [], version: 0 };
  if (!cache) {
    cache = readCacheFile();
    if (cache) version += 1;
  }
  const stale = !cache || Date.now() - cache.fetchedAt > refreshMs || cache.pages.length !== urls.length;
  if (stale && !refreshing) {
    refreshing = refreshLive()
      .catch((e) => console.error("[rykko] live refresh failed", e))
      .finally(() => {
        refreshing = null;
      });
  }
  const listed = new Set(urls.map((u) => u.url));
  const passages: Passage[] = [];
  for (const page of cache?.pages ?? []) {
    if (!page.ok || !listed.has(page.url)) continue;
    page.chunks.forEach((c, i) =>
      passages.push({
        id: `l${hash(page.url)}_${i}`,
        kind: "page",
        title: page.label || c.title,
        heading: c.heading,
        text: c.text,
        href: page.url,
      }),
    );
  }
  return { passages, version };
}

/** Status for GET /api/rykko/chat. */
export function liveStatus() {
  const { urls, refreshMs } = liveConfig();
  return {
    configured: urls.length,
    refreshMinutes: Math.round(refreshMs / 60_000),
    fetchedAt: cache ? new Date(cache.fetchedAt).toISOString() : null,
    pages: (cache?.pages ?? []).map((p) => ({ url: p.url, ok: p.ok, passages: p.chunks.length, error: p.error })),
  };
}
