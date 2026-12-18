import {
  clearIndex, configuredLimit, mediaEntry, readIndex, saveLimit, touchIndex, updateIndex, type MediaEntry,
} from './media-cache-index';

// Sent pictures and downloads go through the same cache and capacity controller.
const CACHE_NAME = 'flare-im-media-v2';
const unscopedCacheName = 'flare-im-media-v1';
const KEY_PREFIX = 'https://flare-im.local/media/';
const unscopedKeyPrefix = `${KEY_PREFIX}file/`;

export class BrowserMediaScope {
  readonly prefix: string;
  readonly #controller = new AbortController();
  readonly signal = this.#controller.signal;
  readonly #messageFiles = new Map<string, Set<string>>();

  constructor(readonly accountPartition: string) {
    this.prefix = `${KEY_PREFIX}session/${encodeURIComponent(accountPartition)}/${crypto.randomUUID()}/`;
  }

  rememberMessageFile(messageId: string, fileId: string): void {
    if (!messageId || !fileId || this.signal.aborted) return;
    const files = this.#messageFiles.get(messageId) ?? new Set<string>();
    files.add(fileId);
    this.#messageFiles.set(messageId, files);
  }

  takeMessageFiles(messageId: string): string[] {
    const files = this.#messageFiles.get(messageId);
    this.#messageFiles.delete(messageId);
    return [...(files ?? [])];
  }

  retire(): Promise<void> {
    this.#controller.abort();
    this.#messageFiles.clear();
    return deleteMediaWhere(key => key.startsWith(this.prefix));
  }
}

const legacyCleanup = new WeakMap<CacheStorage, Promise<boolean>>();

async function openMediaCache(): Promise<Cache> {
  const storage = globalThis.caches;
  if (!legacyCleanup.has(storage)) {
    legacyCleanup.set(storage, storage.delete(unscopedCacheName).catch(() => {
      legacyCleanup.delete(storage);
      return false;
    }));
  }
  await legacyCleanup.get(storage);
  return storage.open(CACHE_NAME);
}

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

function cacheKey(fileId: string, scope?: BrowserMediaScope): string {
  return `${scope?.prefix ?? unscopedKeyPrefix}${encodeURIComponent(fileId.trim())}`;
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
export function beginBrowserMediaAccess(fileId: string, scope?: BrowserMediaScope) {
  const controller = new AbortController();
  active.set(controller, cacheKey(fileId, scope));
  const signal = scope ? AbortSignal.any([scope.signal, controller.signal]) : controller.signal;
  return { signal, finish: () => active.delete(controller) };
}

function invalidateDisplays(matches: (key: string) => boolean): void {
  for (const [controller, key] of active) {
    if (matches(key)) controller.abort();
  }
  for (const ref of displays) {
    const display = ref.deref();
    if (!display) displays.delete(ref);
    else display.invalidate(matches);
  }
}

export async function deleteBrowserMedia(fileId: string, scope?: BrowserMediaScope): Promise<void> {
  const fid = fileId.trim();
  if (!fid) return;
  const key = cacheKey(fid, scope);
  await deleteMediaWhere(candidate => candidate === key, key);
}

async function deleteMediaWhere(matches: (key: string) => boolean, exactKey?: string): Promise<void> {
  invalidateDisplays(matches);
  if (!isBrowserMediaCacheAvailable()) return;
  await updateCache(async () => {
    const cache = await openMediaCache();
    const keys = exactKey ? [exactKey] : (await cache.keys()).map(request => request.url).filter(matches);
    for (const key of keys) await cache.delete(key);
    await updateIndex([], keys);
  }, exactKey);
}

export async function clearBrowserMediaCache(): Promise<void> {
  invalidateDisplays(() => true);
  if (!isBrowserMediaCacheAvailable()) {
    return;
  }
  const result = updateCache(async () => {
    await caches.delete(unscopedCacheName);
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

/** Reconcile existing cache entries and metadata orphaned by browser eviction. */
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
    const cache = await openMediaCache();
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
    const cache = await openMediaCache();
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

function recordUse(key: string, fromDisk: boolean): void {
  // A failed metadata write must not prevent display of bytes already in hand.
  void updateCache(async () => {
    if (await touchIndex(key) || !fromDisk) return;
    const cache = await openMediaCache();
    const state = await inventory(cache);
    await trim(cache, state);
  }).catch(() => undefined);
}

/** The cached bytes for [fileId], if any. */
export async function readBrowserMediaBlob(fileId: string, signal?: AbortSignal, scope?: BrowserMediaScope): Promise<Blob | undefined> {
  const fid = fileId.trim();
  if (!fid || !isBrowserMediaCacheAvailable()) {
    return undefined;
  }
  const key = cacheKey(fid, scope);
  await Promise.all([clearing, pending.get(key)]);
  if (signal?.aborted) return undefined;
  const cache = await openMediaCache();
  const hit = await cache.match(key);
  if (!hit) return undefined;
  const blob = await hit.blob();
  if (signal?.aborted) return undefined;
  recordUse(key, true);
  return blob;
}

/** Stores bytes already in hand (a download that just finished) under [fileId]. */
export async function cacheBrowserMediaBlob(fileId: string, blob: Blob, scope?: BrowserMediaScope, signal = scope?.signal): Promise<boolean> {
  const fid = fileId.trim();
  if (!fid || !isBrowserMediaCacheAvailable()) {
    return false;
  }
  const key = cacheKey(fid, scope);
  return updateCache(async () => {
    if (signal?.aborted) return false;
    const cache = await openMediaCache();
    const state = await inventory(cache);
    if (blob.size > state.maxBytes) {
      await trim(cache, state);
      return false;
    }
    const entry = mediaEntry(key, blob.size);
    await trim(cache, state, entry);
    if (signal?.aborted) return false;
    await cache.put(entry.key, new Response(blob, {
      headers: {
        'content-type': blob.type || 'application/octet-stream',
        'content-length': String(blob.size),
      },
    }));
    if (signal?.aborted) {
      await cache.delete(key);
      await updateIndex([], [key]);
      return false;
    }
    await updateIndex([entry], []);
    return true;
  }, key);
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
  held(fileId: string, scope?: BrowserMediaScope): { url: string; blob: Blob } | undefined {
    const key = cacheKey(fileId, scope);
    const copy = this.copies.get(key);
    if (copy !== undefined) {
      this.copies.delete(key);
      this.copies.set(key, copy);
      recordUse(key, false);
    }
    return copy;
  }

  get(fileId: string, scope?: BrowserMediaScope): string | undefined {
    return this.held(fileId, scope)?.url;
  }

  /** The address that shows [blob] for [fileId]; an address already held is kept. */
  show(fileId: string, blob: Blob, scope?: BrowserMediaScope): string {
    scope?.signal.throwIfAborted();
    const held = this.get(fileId, scope);
    if (held !== undefined) return held;
    const url = URL.createObjectURL(blob);
    this.copies.set(cacheKey(fileId, scope), { url, blob });
    for (const oldest of this.copies.keys()) {
      if (this.copies.size <= this.limit) break;
      this.deleteKey(oldest);
    }
    return url;
  }

  owns(url: string): boolean {
    for (const copy of this.copies.values()) if (copy.url === url) return true;
    return false;
  }

  private deleteKey(key: string): void {
    const copy = this.copies.get(key);
    if (!copy) return;
    revokeBrowserMediaBlobUrl(copy.url);
    this.copies.delete(key);
  }

  clear(): void {
    this.invalidate(() => true);
  }

  invalidate(matches: (key: string) => boolean): void {
    for (const key of this.copies.keys()) if (matches(key)) this.deleteKey(key);
  }
}
