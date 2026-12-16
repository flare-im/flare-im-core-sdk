// The WASM core writes pictures it sends to the same entries (engine `web_sent_cache.rs`): change both together.
const CACHE_NAME = 'flare-im-media-v1';
const KEY_PREFIX = 'https://flare-im.local/media/';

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

export async function deleteBrowserMedia(fileId: string): Promise<void> {
  const fid = fileId.trim();
  if (!fid || !isBrowserMediaCacheAvailable()) {
    return;
  }
  const cache = await caches.open(CACHE_NAME);
  await cache.delete(cacheKey(fid));
}

export async function clearBrowserMediaCache(): Promise<void> {
  if (!isBrowserMediaCacheAvailable()) {
    return;
  }
  await caches.delete(CACHE_NAME);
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
  const cache = await caches.open(CACHE_NAME);
  const keys = await cache.keys();
  const mediaKeys = keys.filter((request) => request.url.startsWith(KEY_PREFIX));
  let totalBytes = 0;
  for (const request of mediaKeys) {
    const response = await cache.match(request);
    if (!response) continue;
    const blob = await response.blob();
    totalBytes += blob.size;
  }
  return {
    effectiveRoot: `cache-api://${CACHE_NAME}`,
    defaultRoot: `cache-api://${CACHE_NAME}`,
    maxBytes: 0,
    maxBytesIsDefault: true,
    totalBytes,
    entryCount: mediaKeys.length,
    cacheApiAvailable: true,
  };
}

/** The cached bytes for [fileId], if any. */
export async function readBrowserMediaBlob(fileId: string): Promise<Blob | undefined> {
  const fid = fileId.trim();
  if (!fid || !isBrowserMediaCacheAvailable()) {
    return undefined;
  }
  const cache = await caches.open(CACHE_NAME);
  const hit = await cache.match(cacheKey(fid));
  return hit ? hit.blob() : undefined;
}

/** Stores bytes already in hand (a download that just finished) under [fileId]. */
export async function cacheBrowserMediaBlob(fileId: string, blob: Blob): Promise<boolean> {
  const fid = fileId.trim();
  if (!fid || !isBrowserMediaCacheAvailable()) {
    return false;
  }
  const cache = await caches.open(CACHE_NAME);
  await cache.put(
    cacheKey(fid),
    new Response(blob, {
      headers: {
        'content-type': blob.type || 'application/octet-stream',
        'content-length': String(blob.size),
      },
    }),
  );
  return true;
}

/**
 * The copies this page has shown, by fileId, most recently shown last: a remount answers from here at once instead
 * of reading Cache Storage again. Past [limit] entries the oldest is dropped and its `blob:` address revoked.
 */
export class BrowserMediaDisplayUrls {
  private readonly copies = new Map<string, { url: string; blob: Blob }>();

  constructor(private readonly limit = 300) {}

  /** The copy of [fileId] this page holds, marked as the most recently shown. */
  held(fileId: string): { url: string; blob: Blob } | undefined {
    const copy = this.copies.get(fileId);
    if (copy !== undefined) {
      this.copies.delete(fileId);
      this.copies.set(fileId, copy);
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
    for (const [oldest, old] of this.copies) {
      if (this.copies.size <= this.limit) break;
      this.copies.delete(oldest);
      revokeBrowserMediaBlobUrl(old.url);
    }
    return url;
  }

  owns(url: string): boolean {
    for (const copy of this.copies.values()) if (copy.url === url) return true;
    return false;
  }

  clear(): void {
    for (const copy of this.copies.values()) revokeBrowserMediaBlobUrl(copy.url);
    this.copies.clear();
  }
}
