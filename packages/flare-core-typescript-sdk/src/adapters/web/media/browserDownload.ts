/**
 * Browser "save to device": the user's chosen folder (File System Access API, where the browser
 * has it) or the browser's own download flow.
 *
 * A folder the user picked is remembered as a directory handle in IndexedDB. Writing to it needs
 * the user's permission again in a later session; when the browser does not grant it, the file
 * goes through the browser's download flow instead and the result says so (`savedVia`).
 */

import { settingsTx } from './media-settings';

const DIRECTORY_KEY = 'downloadDirectory';

/** Minimal File System Access API surface (not in every TS DOM lib yet). */
interface WritableFileStream {
  write(data: Blob): Promise<void>;
  close(): Promise<void>;
  abort?(): Promise<void>;
}
interface FileHandleLike {
  createWritable(): Promise<WritableFileStream>;
}
export interface DirectoryHandleLike {
  readonly kind: 'directory';
  readonly name: string;
  getFileHandle(name: string, options?: { create?: boolean }): Promise<FileHandleLike>;
  queryPermission?(descriptor: { mode: 'read' | 'readwrite' }): Promise<PermissionState>;
  requestPermission?(descriptor: { mode: 'read' | 'readwrite' }): Promise<PermissionState>;
}
type ShowDirectoryPicker = (options?: {
  id?: string;
  mode?: 'read' | 'readwrite';
  startIn?: string;
}) => Promise<DirectoryHandleLike>;

function directoryPicker(): ShowDirectoryPicker | undefined {
  const picker = (globalThis as { showDirectoryPicker?: ShowDirectoryPicker }).showDirectoryPicker;
  return typeof picker === 'function' ? picker : undefined;
}

/** Whether this browser lets the user pick a download folder. */
export function supportsDownloadDirectoryPicker(): boolean {
  return directoryPicker() !== undefined && typeof indexedDB !== 'undefined';
}

/** The folder the user picked earlier, if any. */
export async function storedDownloadDirectory(): Promise<DirectoryHandleLike | undefined> {
  if (typeof indexedDB === 'undefined') return undefined;
  try {
    const handle = await settingsTx('readonly', (store) => store.get(DIRECTORY_KEY));
    return handle && (handle as DirectoryHandleLike).kind === 'directory'
      ? (handle as DirectoryHandleLike)
      : undefined;
  } catch {
    return undefined;
  }
}

/** Asks the user for a folder. Must run inside a user gesture (a click). */
export async function pickDownloadDirectory(): Promise<DirectoryHandleLike> {
  const picker = directoryPicker();
  if (!picker) {
    throw new Error('this browser cannot pick a download folder');
  }
  const handle = await picker({ id: 'flare-downloads', mode: 'readwrite', startIn: 'downloads' });
  await settingsTx('readwrite', (store) => store.put(handle, DIRECTORY_KEY));
  return handle;
}

/** A file saved into the picked folder, remembered by its download key. */
export interface SavedDownloadRecord {
  directory: string;
  fileName: string;
}

const savedDownloadKey = (downloadKey: string) => `download:${downloadKey}`;

/** Remembers that [downloadKey] was saved as [record] in the picked folder. */
export async function recordSavedDownload(downloadKey: string, record: SavedDownloadRecord): Promise<void> {
  if (typeof indexedDB === 'undefined' || !downloadKey) return;
  await settingsTx('readwrite', (store) => store.put({ ...record }, savedDownloadKey(downloadKey)));
}

export async function savedDownloadRecord(downloadKey: string): Promise<SavedDownloadRecord | undefined> {
  if (typeof indexedDB === 'undefined' || !downloadKey) return undefined;
  try {
    const value = (await settingsTx('readonly', (store) => store.get(savedDownloadKey(downloadKey)))) as
      | Partial<SavedDownloadRecord>
      | undefined;
    return value && typeof value.fileName === 'string' && value.fileName
      ? { directory: String(value.directory ?? ''), fileName: value.fileName }
      : undefined;
  } catch {
    return undefined;
  }
}

export async function forgetSavedDownload(downloadKey: string): Promise<void> {
  if (typeof indexedDB === 'undefined' || !downloadKey) return;
  await settingsTx('readwrite', (store) => store.delete(savedDownloadKey(downloadKey))).catch(() => undefined);
}

/**
 * Whether [record] is still in the picked folder: `present`, `missing`, or `unknown` when the browser will not let
 * this page look (no folder, another folder picked since, or no read permission — [interactive] asks for it, which
 * needs a user gesture).
 */
export async function savedDownloadPresence(
  record: SavedDownloadRecord,
  interactive: boolean,
): Promise<'present' | 'missing' | 'unknown'> {
  const dir = await storedDownloadDirectory();
  if (!dir || dir.name !== record.directory) return 'unknown';
  try {
    const descriptor = { mode: 'read' as const };
    let state = await dir.queryPermission?.(descriptor);
    if (state !== 'granted' && interactive) state = await dir.requestPermission?.(descriptor);
    if (state !== 'granted') return 'unknown';
  } catch {
    return 'unknown';
  }
  return (await fileExists(dir, record.fileName)) ? 'present' : 'missing';
}

export async function forgetDownloadDirectory(): Promise<void> {
  if (typeof indexedDB === 'undefined') return;
  await settingsTx('readwrite', (store) => store.delete(DIRECTORY_KEY));
}

/** Write access to [handle]: granted already, or asked for (needs a user gesture), else none. */
async function ensureWritable(handle: DirectoryHandleLike): Promise<boolean> {
  try {
    const descriptor = { mode: 'readwrite' as const };
    if ((await handle.queryPermission?.(descriptor)) === 'granted') return true;
    return (await handle.requestPermission?.(descriptor)) === 'granted';
  } catch {
    return false;
  }
}

function splitName(fileName: string): [string, string] {
  const dot = fileName.lastIndexOf('.');
  return dot > 0 ? [fileName.slice(0, dot), fileName.slice(dot)] : [fileName, ''];
}

async function fileExists(dir: DirectoryHandleLike, name: string): Promise<boolean> {
  try {
    await dir.getFileHandle(name);
    return true;
  } catch {
    return false;
  }
}

/** `name.ext`, else `name (1).ext`, `name (2).ext`, … — the same naming the native core uses. */
export async function uniqueDownloadName(dir: DirectoryHandleLike, fileName: string): Promise<string> {
  if (!(await fileExists(dir, fileName))) return fileName;
  const [stem, ext] = splitName(fileName);
  for (let i = 1; i < 10_000; i += 1) {
    const candidate = `${stem} (${i})${ext}`;
    if (!(await fileExists(dir, candidate))) return candidate;
  }
  return `${stem}_${Date.now()}${ext}`;
}

const EXTENSION_FOR_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/bmp": "bmp",
  "image/svg+xml": "svg",
  "video/mp4": "mp4",
  "video/quicktime": "mov",
  "video/webm": "webm",
  "audio/mpeg": "mp3",
  "audio/mp4": "m4a",
  "audio/aac": "aac",
  "audio/ogg": "ogg",
  "audio/wav": "wav",
  "application/pdf": "pdf",
  "application/zip": "zip",
  "text/plain": "txt",
};

/**
 * [fileName] with an extension from [mimeType] when it has none — pictures and videos usually
 * carry no file name, and a saved file without an extension does not open. Same rule as the core.
 */
export function withExtensionFor(fileName: string, mimeType: string): string {
  if (/\.[A-Za-z0-9]{1,8}$/.test(fileName)) return fileName;
  const ext = EXTENSION_FOR_MIME[mimeType.split(";")[0]?.trim().toLowerCase() ?? ""];
  return ext ? `${fileName}.${ext}` : fileName;
}

/** The original image's type from a bounded header read of the downloaded bytes. */
export async function downloadedImageType(blob: Blob): Promise<{ mime: string; extension: string } | undefined> {
  const bytes = new Uint8Array(await blob.slice(0, 4096).arrayBuffer());
  const text = (start: number, end: number) => String.fromCharCode(...bytes.subarray(start, end));
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return { mime: "image/jpeg", extension: "jpg" };
  }
  if (text(0, 8) === "\x89PNG\r\n\x1a\n") return { mime: "image/png", extension: "png" };
  if (text(0, 6) === "GIF87a" || text(0, 6) === "GIF89a") return { mime: "image/gif", extension: "gif" };
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return { mime: "image/webp", extension: "webp" };
  if (text(0, 2) === "BM") return { mime: "image/bmp", extension: "bmp" };
  if (text(0, 4) === "II*\x00" || text(0, 4) === "MM\x00*") return { mime: "image/tiff", extension: "tiff" };
  if (text(4, 8) === "ftyp") {
    switch (text(8, 12)) {
      case "avif":
      case "avis":
        return { mime: "image/avif", extension: "avif" };
      case "heic":
      case "heix":
      case "hevc":
      case "hevx":
        return { mime: "image/heic", extension: "heic" };
      case "mif1":
      case "msf1":
        return { mime: "image/heif", extension: "heif" };
    }
  }
  const svg = /^\s*(?:(?:<\?[^?]*\?>|<!--[\s\S]*?-->|<!DOCTYPE\s+svg\b[^>]*>)\s*)*<(?:[\w.-]+:)?svg(?=[\s/>])/u;
  if (svg.test(new TextDecoder().decode(bytes))) return { mime: "image/svg+xml", extension: "svg" };
  return undefined;
}

/** Characters no file system accepts, and path separators, become `_`. */
export function sanitizeDownloadFileName(raw: string): string {
  const base = raw.trim().split(/[\\/]/).filter(Boolean).pop() ?? '';
  const cleaned = Array.from(base)
    .map((ch) => (ch.charCodeAt(0) < 0x20 || '?%*:|"<>'.includes(ch) ? '_' : ch))
    .join('')
    .slice(0, 200)
    .replace(/^[ .]+|[ .]+$/g, '');
  return cleaned || 'download';
}

export interface SavedToFolder {
  directory: string;
  fileName: string;
}

/** Writes [blob] into the picked folder; `undefined` when there is no folder or no permission. */
export async function saveBlobToPickedDirectory(
  blob: Blob,
  fileName: string,
): Promise<SavedToFolder | undefined> {
  const dir = await storedDownloadDirectory();
  if (!dir || !(await ensureWritable(dir))) return undefined;
  const name = await uniqueDownloadName(dir, sanitizeDownloadFileName(fileName));
  const file = await dir.getFileHandle(name, { create: true });
  const writable = await file.createWritable();
  try {
    await writable.write(blob);
    await writable.close();
  } catch (error) {
    await writable.abort?.().catch(() => undefined);
    throw error;
  }
  return { directory: dir.name, fileName: name };
}

/** Hands [blob] (or a URL) to the browser's download flow under [fileName]. */
export function saveThroughBrowser(source: Blob | string, fileName: string): void {
  if (typeof document === 'undefined') {
    throw new Error('no document to start a browser download');
  }
  const href = typeof source === 'string' ? source : URL.createObjectURL(source);
  const anchor = document.createElement('a');
  anchor.href = href;
  anchor.download = sanitizeDownloadFileName(fileName);
  anchor.rel = 'noopener';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  if (typeof source !== 'string') {
    // The browser reads the blob asynchronously after the click.
    setTimeout(() => URL.revokeObjectURL(href), 60_000);
  }
}

export class BrowserDownloadLimitError extends RangeError {
  constructor() {
    super('attachment exceeds the browser buffer limit');
  }
}

export class BrowserDownloadHttpError extends Error {
  constructor(readonly status: number) {
    super(`download failed: HTTP ${status}`);
  }
}

/** Fetches [url] as a blob, reporting progress and honouring [signal] and [limit]. */
export async function fetchBlob(
  url: string,
  signal: AbortSignal,
  onProgress?: (downloaded: number, total: number | undefined) => void,
  limit = 128 * 1024 ** 2,
): Promise<Blob> {
  signal.throwIfAborted();
  const response = await fetch(url, { mode: 'cors', credentials: 'omit', signal });
  signal.throwIfAborted();
  if (!response.ok) {
    throw new BrowserDownloadHttpError(response.status);
  }
  const lengthHeader = Number(response.headers.get('content-length'));
  const total = Number.isFinite(lengthHeader) && lengthHeader > 0 ? lengthHeader : undefined;
  const type = response.headers.get('content-type') ?? '';
  if (total !== undefined && total > limit) {
    await response.body?.cancel().catch(() => undefined);
    throw new BrowserDownloadLimitError();
  }
  if (!response.body) {
    const blob = await response.blob();
    signal.throwIfAborted();
    if (blob.size > limit) throw new BrowserDownloadLimitError();
    onProgress?.(blob.size, total ?? blob.size);
    return blob;
  }
  const reader = response.body.getReader();
  const abort = () => { void reader.cancel().catch(() => undefined); };
  signal.addEventListener('abort', abort, { once: true });
  const chunks: BlobPart[] = [];
  let downloaded = 0;
  try {
    onProgress?.(0, total);
    for (;;) {
      signal.throwIfAborted();
      const { done, value } = await reader.read();
      signal.throwIfAborted();
      if (done) break;
      downloaded += value.byteLength;
      if (downloaded > limit) throw new BrowserDownloadLimitError();
      chunks.push(value);
      onProgress?.(downloaded, total);
    }
    return new Blob(chunks, { type });
  } catch (error) {
    await reader.cancel().catch(() => undefined);
    throw error;
  } finally {
    signal.removeEventListener('abort', abort);
    reader.releaseLock();
  }
}
