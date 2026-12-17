import { settingsTx } from './media-settings';

export interface MediaEntry {
  key: string;
  size: number;
  lastUsed: number;
}

// Keep only metadata here. An array key cannot collide with the download settings' string keys.
const indexKey = (key: string) => ['cache', key];
const indexRange = () => IDBKeyRange.bound(['cache'], ['cache', []]);
const LIMIT_KEY = 'cacheMaxBytes';

export async function configuredLimit(): Promise<number> {
  if (typeof indexedDB === 'undefined') return 0;
  const value = await settingsTx('readonly', store => store.get(LIMIT_KEY));
  return Number.isSafeInteger(value) && value > 0 ? value : 0;
}

export async function saveLimit(bytes: number): Promise<void> {
  await settingsTx('readwrite', store => store.put(bytes, LIMIT_KEY));
}

// Cache Storage can be available without IndexedDB. In that case only recency is page-local.
const local = new Map<string, MediaEntry>();
let clock = 0;

export function mediaEntry(key: string, size: number): MediaEntry {
  clock = Math.max(clock + 1, Date.now());
  return { key, size, lastUsed: clock };
}

export async function readIndex(): Promise<Map<string, MediaEntry>> {
  if (typeof indexedDB === 'undefined') return new Map(local);
  const entries: MediaEntry[] = await settingsTx('readonly', store => store.getAll(indexRange()));
  for (const entry of entries) clock = Math.max(clock, entry.lastUsed);
  return new Map(entries.map(entry => [entry.key, entry]));
}

/** A memory hit can outlive its disk copy. Never recreate a removed row just to touch it. */
export async function touchIndex(key: string): Promise<boolean> {
  if (typeof indexedDB === 'undefined') {
    const entry = local.get(key);
    if (entry) local.set(key, mediaEntry(key, entry.size));
    return !!entry;
  }
  const entry = await settingsTx('readwrite', store => {
    const read = store.get(indexKey(key));
    read.onsuccess = () => {
      if (read.result) store.put(mediaEntry(key, read.result.size), indexKey(key));
    };
    return read;
  });
  return !!entry;
}

export async function updateIndex(added: MediaEntry[], removed: string[]): Promise<void> {
  if (!added.length && !removed.length) return;
  if (typeof indexedDB === 'undefined') {
    for (const key of removed) local.delete(key);
    for (const entry of added) local.set(entry.key, entry);
    return;
  }
  await settingsTx('readwrite', store => {
    let last!: IDBRequest;
    for (const key of removed) last = store.delete(indexKey(key));
    for (const entry of added) last = store.put(entry, indexKey(entry.key));
    return last;
  });
}

export async function clearIndex(): Promise<void> {
  local.clear();
  if (typeof indexedDB !== 'undefined') await settingsTx('readwrite', store => store.delete(indexRange()));
}
