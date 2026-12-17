import {
  clearIndex, configuredLimit, mediaEntry, readIndex, saveLimit, touchIndex, updateIndex, type MediaEntry,
} from './media-cache-index';

// The WASM core writes pictures it sends to the same entries (engine `web_sent_cache.rs`): change both together.
const CACHE_NAME = 'flare-im-media-v1';
const KEY_PREFIX = 'https://flare-im.local/media/';

// Cache Storage has no transaction spanning a put and a later delete. Order mutations
// across tabs with Web Locks when available, and always preserve this page's order.
let writes = Promise.resolve();
let clearing = writes;
const pending = new Map<string, Promise<void>>();

function updateCache<T>(run: () => Promise<T>, fileId?: string): Promise<T> {
  const result = writes.then(async () => globalThis.navigator?.locks
    ? await navigator.locks.request(CACHE_NAME, run)
    : run());
  // A failed write still reaches its caller, without blocking the next cleanup.
  writes = result.then(() => undefined, () => undefined);
  if (fileId) {
    const done = writes;
    pending.set(fileId, done);
    void done.then(() => {
      if (pending.get(fileId) === done) pending.delete(fileId);
    });
  }
  return result;
}

function cacheKey(fileId: string): string {
  return `${KEY_PREFIX}${encodeURIComponent(fileId.trim())}`;
}

export function isBrowserMediaCacheAvailable(): boolean {
  return typeof globalThis.caches !== 'undefined';
}

export function revokeBrowserMediaBlobUrl(blobUrl: string): void {
  if (blobUrl.startsWith('blob:')) {
    URL.revokeObjectURL(blobUrl);
  }
}

// Clients own their display URLs, but all of them read the same Cache Storage keys.
const displays = new Set<WeakRef<BrowserMediaDisplayUrls>>();
const active = new Map<AbortController, string>();

/** A read or download may outlive removal, even if the fetch itself can be aborted. */
export function beginBrowserMediaAccess(fileId: string) {
  const controller = new AbortController();
  active.set(controller, fileId);
  return { signal: controller.signal, finish: () => active.delete(controller) };
}

function invalidateDisplays(fileId?: string): void {
  for (const [controller, id] of active) {
    if (!fileId || id === fileId) controller.abort();
  }
  for (const ref of displays) {
    const display = ref.deref();
    if (!display) displays.delete(ref);
    else if (fileId) display.delete(fileId);
    else display.clear();
  }
}

export async function deleteBrowserMedia(fileId: string): Promise<void> {
  const fid = fileId.trim();
  if (!fid) return;
  invalidateDisplays(fid);
  if (!isBrowserMediaCacheAvailable()) return;
  await updateCache(async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.delete(cacheKey(fid));
    await updateIndex([], [cacheKey(fid)]);
  }, fid);
}

export async function clearBrowserMediaCache(): Promise<void> {
  invalidateDisplays();
  if (!isBrowserMediaCacheAvailable()) {
    return;
  }
  const result = updateCache(async () => {
    await caches.delete(CACHE_NAME);
    await clearIndex();
  });
  clearing = writes;
  await result;
}

const DEFAULT_MAX_BYTES = 1024 ** 3;

async function capacity(totalBytes: number, limit: number): Promise<number> {
  try {
    const estimate = await globalThis.navigator?.storage?.estimate?.();
    const quota = estimate?.quota;
    if (quota !== undefined && Number.isFinite(quota) && quota >= 0) {
      // Share the origin with messages and other data. Leave 5% free even under pressure.
      const other = Math.max(0, (estimate?.usage ?? 0) - totalBytes);
      return Math.max(0, Math.floor(Math.min(limit, quota / 5, quota * 0.95 - other)));
    }
  } catch {
    // Storage estimation is optional and may be denied even when Cache Storage works.
  }
  return limit;
}

/** Include entries written directly by WASM and discard metadata orphaned by browser eviction. */
async function inventory(cache: Cache) {
  const [keys, index, limit] = await Promise.all([cache.keys(), readIndex(), configuredLimit()]);
  const entries = new Map<string, MediaEntry>();
  const added: MediaEntry[] = [];
  let totalBytes = 0;
  for (const { url } of keys) {
    if (!url.startsWith(KEY_PREFIX)) continue;
    let entry = index.get(url);
    if (!entry) {
      const response = await cache.match(url);
      if (!response) continue;
      const length = Number(response.headers.get('content-length'));
      const size = Number.isSafeInteger(length) && length > 0 ? length : (await response.blob()).size;
      entry = mediaEntry(url, size);
      added.push(entry);
    }
    entries.set(url, entry);
    index.delete(url);
    totalBytes += entry.size;
  }
  await updateIndex(added, [...index.keys()]);
  const maxBytes = await capacity(totalBytes, limit || DEFAULT_MAX_BYTES);
  return { entries, totalBytes, maxBytes, maxBytesIsDefault: limit === 0 };
}

async function trim(cache: Cache, state: Awaited<ReturnType<typeof inventory>>, incoming?: MediaEntry) {
  const { entries, maxBytes } = state;
  const extra = incoming ? incoming.size - (entries.get(incoming.key)?.size ?? 0) : 0;
  if (state.totalBytes + extra <= maxBytes) return;
  const removed: string[] = [];
  for (const entry of [...entries.values()].sort((a, b) => a.lastUsed - b.lastUsed)) {
    if (entry.key === incoming?.key) continue;
    await cache.delete(entry.key);
    entries.delete(entry.key);
    removed.push(entry.key);
    state.totalBytes -= entry.size;
    if (state.totalBytes + extra <= maxBytes) break;
  }
  await updateIndex([], removed);
}

export function setBrowserMediaCacheMaxBytes(bytes: number): Promise<void> {
  return updateCache(async () => {
    await saveLimit(bytes);
    const cache = await caches.open(CACHE_NAME);
    await trim(cache, await inventory(cache));
  });
}

export async function browserMediaCacheStats(): Promise<{
  effectiveRoot: string;
  defaultRoot: string;
  maxBytes: number;
  maxBytesIsDefault: boolean;
  totalBytes: number;
  entryCount: number;
  cacheApiAvailable: boolean;
}> {
  if (!isBrowserMediaCacheAvailable()) {
    return {
      effectiveRoot: 'browser-http-cache',
      defaultRoot: 'browser-http-cache',
      maxBytes: 0,
      maxBytesIsDefault: true,
      totalBytes: 0,
      entryCount: 0,
      cacheApiAvailable: false,
    };
  }
  return updateCache(async () => {
    const cache = await caches.open(CACHE_NAME);
    const state = await inventory(cache);
    await trim(cache, state);
    return {
      effectiveRoot: `cache-api://${CACHE_NAME}`,
      defaultRoot: `cache-api://${CACHE_NAME}`,
      maxBytes: state.maxBytes,
      maxBytesIsDefault: state.maxBytesIsDefault,
      totalBytes: state.totalBytes,
      entryCount: state.entries.size,
      cacheApiAvailable: true,
    };
  });
}

function recordUse(fileId: string, fromDisk: boolean): void {
  // A failed metadata write must not prevent display of bytes already in hand.
  void updateCache(async () => {
    if (await touchIndex(cacheKey(fileId)) || !fromDisk) return;
    const cache = await caches.open(CACHE_NAME);
    const state = await inventory(cache);
    await trim(cache, state);
  }).catch(() => undefined);
}

/** The cached bytes for [fileId], if any. */
export async function readBrowserMediaBlob(fileId: string, signal?: AbortSignal): Promise<Blob | undefined> {
  const fid = fileId.trim();
  if (!fid || !isBrowserMediaCacheAvailable()) {
    return undefined;
  }
  await Promise.all([clearing, pending.get(fid)]);
  if (signal?.aborted) return undefined;
  const cache = await caches.open(CACHE_NAME);
  const hit = await cache.match(cacheKey(fid));
  if (!hit) return undefined;
  const blob = await hit.blob();
  if (!signal?.aborted) recordUse(fid, true);
  return blob;
}

/** Stores bytes already in hand (a download that just finished) under [fileId]. */
export async function cacheBrowserMediaBlob(fileId: string, blob: Blob): Promise<boolean> {
  const fid = fileId.trim();
  if (!fid || !isBrowserMediaCacheAvailable()) {
    return false;
  }
  return updateCache(async () => {
    const cache = await caches.open(CACHE_NAME);
    const state = await inventory(cache);
    if (blob.size > state.maxBytes) {
      await trim(cache, state);
      return false;
    }
    const entry = mediaEntry(cacheKey(fid), blob.size);
    await trim(cache, state, entry);
    await cache.put(entry.key, new Response(blob, {
      headers: {
        'content-type': blob.type || 'application/octet-stream',
        'content-length': String(blob.size),
      },
    }));
    await updateIndex([entry], []);
    return true;
  }, fid);
}

/**
 * The copies this page has shown, by fileId, most recently shown last: a remount answers from here at once instead
 * of reading Cache Storage again. Past [limit] entries the oldest is dropped and its `blob:` address revoked.
 */
export class BrowserMediaDisplayUrls {
  private readonly copies = new Map<string, { url: string; blob: Blob }>();

  constructor(private readonly limit = 300) {
    displays.add(new WeakRef(this));
  }

  /** The copy of [fileId] this page holds, marked as the most recently shown. */
  held(fileId: string): { url: string; blob: Blob } | undefined {
    const copy = this.copies.get(fileId);
    if (copy !== undefined) {
      this.copies.delete(fileId);
      this.copies.set(fileId, copy);
      recordUse(fileId, false);
    }
    return copy;
  }

  get(fileId: string): string | undefined {
    return this.held(fileId)?.url;
  }

  /** The address that shows [blob] for [fileId]; an address already held is kept. */
  show(fileId: string, blob: Blob): string {
    const held = this.get(fileId);
    if (held !== undefined) return held;
    const url = URL.createObjectURL(blob);
    this.copies.set(fileId, { url, blob });
    for (const oldest of this.copies.keys()) {
      if (this.copies.size <= this.limit) break;
      this.delete(oldest);
    }
    return url;
  }

  owns(url: string): boolean {
    for (const copy of this.copies.values()) if (copy.url === url) return true;
    return false;
  }

  delete(fileId: string): void {
    const copy = this.copies.get(fileId);
    if (!copy) return;
    revokeBrowserMediaBlobUrl(copy.url);
    this.copies.delete(fileId);
  }

  clear(): void {
    for (const copy of this.copies.values()) revokeBrowserMediaBlobUrl(copy.url);
    this.copies.clear();
  }
}
