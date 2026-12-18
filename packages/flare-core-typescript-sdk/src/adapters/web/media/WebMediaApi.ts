import type { MediaApi } from '../../../generated/api/modules/media';
import type {
  AttachmentPlan,
  CopyableImageRequest,
  CopyableImageResponse,
  PlanAttachmentsRequest,
  MediaSavePlanResponse,
  MediaSavedKeyRequest,
  MediaSavedKeyResponse,
  MediaTransferCancellation,
  MediaTransferRequest,
  MediaUploadRecovery,
  MediaUploadRecoveryRequest,
  SaveMessageMediaRequest,
  SaveMessageMediaResponse,
} from '../../../generated/model';
import type {
  CacheRemoteMediaRequest,
  CancelUserFileDownloadRequest,
  DeleteMediaFileRequest,
  DeleteMediaFileResponse,
  DeleteUserDownloadRecordRequest,
  DownloadFileToDownloadsRequest,
  DownloadToUserDirectoryRequest,
  GetMediaUrlRequest,
  GetUserDownloadSavedPathRequest,
  MediaAccessUrl,
  MediaCacheEntry,
  MediaCacheStats,
  MediaResolvedAccess,
  MediaUploadResponse,
  ResolveAttachmentRequest,
  ResolveMediaAccessRequest,
  SetMediaCacheMaxBytesRequest,
  SetMediaCacheRootRequest,
  SetUserDownloadDirectoryRequest,
  SetUserDownloadSubfolderRequest,
  TempDownloadUrlRequest,
  UploadBytesRequest,
  UploadFileRequest,
  UserDownloadDirectory,
  UserDownloadSavedPathResponse,
  UserDownloadSubfolderResponse,
  UserFileDownloadResult,
} from '../../../generated/api/types';
import { FlareSdkException } from '../../../generated/bridge/flareSdkException';
import {
  BrowserMediaDisplayUrls,
  beginBrowserMediaAccess,
  browserMediaCacheStats,
  clearBrowserMediaCache,
  isBrowserMediaCacheAvailable,
  cacheBrowserMediaBlob,
  readBrowserMediaBlob,
  revokeBrowserMediaBlobUrl,
  setBrowserMediaCacheMaxBytes,
} from './browserMediaCache';
import {
  fetchBlob,
  forgetDownloadDirectory,
  forgetSavedDownload,
  pickDownloadDirectory,
  recordSavedDownload,
  sanitizeDownloadFileName,
  saveBlobToPickedDirectory,
  savedDownloadPresence,
  savedDownloadRecord,
  withExtensionFor,
  saveThroughBrowser,
  storedDownloadDirectory,
  supportsDownloadDirectoryPicker,
} from './browserDownload';
import { pickDisplayUrlFromResolved } from './webMediaHelpers';

const WEB_CACHE_UNSUPPORTED =
  'Native media cache is disabled on web/wasm. Use resolveMediaAccess(), resolveDisplayUrl(), or cacheRemoteMedia() with browser Cache API.';

function unsupported(operation: string): never {
  throw new FlareSdkException('operation.not_supported', WEB_CACHE_UNSUPPORTED, operation);
}

/** One cached entry is at most this size (the native core's cache entry limit). */
const CACHE_ENTRY_MAX_BYTES = 32 * 1024 * 1024;

/** Cache fills that download at once, like the native core's. */
const CACHE_FILLS_AT_ONCE = 4;

/** Web download progress: the request may carry a callback (a JS function, not JSON). */
export type WebDownloadProgress = (downloaded: number, total: number | undefined) => void;

function stringField(request: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const value = request[key];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
}

function fileNameFromUrl(url: string): string {
  try {
    const last = new URL(url).pathname.split('/').filter(Boolean).pop();
    return last ? decodeURIComponent(last) : '';
  } catch {
    return '';
  }
}

/**
 * Web media API: gateway presigned URLs + optional browser Cache API storage.
 * Does not persist blobs in IndexedDB or WASM storage.
 */
export class WebMediaApi implements MediaApi {
  private constructor(private readonly inner: MediaApi) {}

  /** In-flight saves by download key, so they can be cancelled. */
  private readonly downloads = new Map<string, AbortController>();

  /** `cacheRemoteMedia` calls in flight by fileId: concurrent calls for one file share one fetch. */
  private readonly caching = new Map<string, { signal: AbortSignal; result: Promise<MediaCacheEntry> }>();

  /** Addresses of the copies this page has shown, answered synchronously ([cachedDisplayUrl]). */
  private readonly shown = new BrowserMediaDisplayUrls();

  /** Cache fills waiting to download. The newest goes first: a chat opens at its newest messages, which ask last. */
  private readonly waitingFills: Array<() => void> = [];
  private downloadingFills = 0;

  readonly cacheApiAvailable = isBrowserMediaCacheAvailable();

  static fromInner(inner: MediaApi): WebMediaApi {
    return new WebMediaApi(inner);
  }

  async uploadFile(request: UploadFileRequest): Promise<MediaUploadResponse> {
    return this.inner.uploadFile(request);
  }

  async uploadImage(request: UploadFileRequest): Promise<MediaUploadResponse> {
    return this.inner.uploadImage(request);
  }

  async uploadVideo(request: UploadFileRequest): Promise<MediaUploadResponse> {
    return this.inner.uploadVideo(request);
  }

  async uploadBytes(request: UploadBytesRequest): Promise<MediaUploadResponse> {
    return this.inner.uploadBytes(request);
  }

  async deleteFile(request: DeleteMediaFileRequest): Promise<DeleteMediaFileResponse> {
    return this.inner.deleteFile(request);
  }

  async planAttachments(request: PlanAttachmentsRequest): Promise<AttachmentPlan> {
    return this.inner.planAttachments(request);
  }

  async copyableImage(request: CopyableImageRequest): Promise<CopyableImageResponse> {
    return this.inner.copyableImage(request);
  }

  async readCopyImage(request: CacheRemoteMediaRequest): Promise<Uint8Array> {
    const entry = await this.cacheRemoteMedia(request);
    const blob = this.shown.held(entry.fileId)?.blob;
    if (!blob) {
      throw new FlareSdkException("serviceUnavailable", "cached image was released", "flare.media.copyable_image");
    }
    return new Uint8Array(await blob.arrayBuffer());
  }

  async savePlan(request: SaveMessageMediaRequest): Promise<MediaSavePlanResponse> {
    return this.inner.savePlan(request);
  }

  /** Native only: the browser saves through savePlan and downloadToUserDirectory. */
  async saveMessageMedia(_request: SaveMessageMediaRequest): Promise<SaveMessageMediaResponse> {
    throw new FlareSdkException(
      'capabilityUnavailable',
      'media.save_message_media is not available on web; use savePlan and downloadToUserDirectory',
      'media.save_message_media',
    );
  }

  async savedKey(request: MediaSavedKeyRequest): Promise<MediaSavedKeyResponse> {
    return this.inner.savedKey(request);
  }

  async uploadRecovery(request: MediaUploadRecoveryRequest): Promise<MediaUploadRecovery> {
    return this.inner.uploadRecovery(request);
  }

  async cancelUpload(request: MediaTransferRequest): Promise<MediaTransferCancellation> {
    return this.inner.cancelUpload(request);
  }

  /** The core cancels uploads; browser saves run here, keyed by their download key. */
  async cancelTransfer(request: MediaTransferRequest): Promise<MediaTransferCancellation> {
    const upload = await this.inner.cancelTransfer(request);
    if (upload.cancelled) return upload;
    return {cancelled: await this.cancelUserFileDownload({downloadKey: request.transferId})};
  }

  async resolveAttachment(request: ResolveAttachmentRequest): Promise<MediaAccessUrl> {
    return this.inner.resolveAttachment(request);
  }

  async getMediaUrl(request: GetMediaUrlRequest): Promise<MediaAccessUrl> {
    return this.inner.getMediaUrl(request);
  }

  async getTempDownloadUrl(request: TempDownloadUrlRequest): Promise<MediaAccessUrl> {
    return this.inner.getTempDownloadUrl(request);
  }

  /** Pure read: never caches. Call [cacheRemoteMedia] to keep a remote result for next time. */
  async resolveMediaAccess(request: ResolveMediaAccessRequest): Promise<MediaResolvedAccess> {
    return this.inner.resolveMediaAccess(request);
  }

  /**
   * The address of this page's copy of [fileId] once [cacheRemoteMedia] has kept it, answered at
   * once (a remount draws the picture in its first frame); undefined until then.
   */
  cachedDisplayUrl(fileId: string): string | undefined {
    return this.shown.get(fileId.trim());
  }

  /**
   * A URL an `<img>`/`<video>` can load: the cached copy (`blob:`) when there is one, else the
   * signed URL. Never caches: [cacheRemoteMedia] keeps a file and answers its `blob:` address.
   * Release a `blob:` URL with [revokeDisplayUrl] when it is no longer shown.
   */
  async resolveDisplayUrl(request: ResolveMediaAccessRequest): Promise<string> {
    const fileId = String(request.fileId ?? '').trim();
    const shown = fileId ? this.shown.get(fileId) : undefined;
    if (shown) return shown;
    if (fileId) {
      const access = beginBrowserMediaAccess(fileId);
      try {
        const cached = await readBrowserMediaBlob(fileId, access.signal);
        access.signal.throwIfAborted();
        if (cached) return this.shown.show(fileId, cached);
      } finally {
        access.finish();
      }
    }
    const resolved = await this.resolveMediaAccess(request);
    const url = pickDisplayUrlFromResolved(resolved);
    if (!url) {
      throw new FlareSdkException('generalError', 'empty media display url', 'media.resolve_display_url');
    }
    return url;
  }

  /** Addresses [cachedDisplayUrl] still answers stay valid. */
  revokeDisplayUrl(url: string): void {
    if (!this.shown.owns(url)) revokeBrowserMediaBlobUrl(url);
  }

  /**
   * Keeps [fileId] in Cache Storage, downloading it once when it is not there (concurrent calls
   * share the download, four download at once, the newest waiting first), and answers the entry with
   * `localPath` as the `blob:` address of the copy as soon as it can be shown. A copy this page holds
   * or Cache Storage has is answered without asking the network.
   */
  async cacheRemoteMedia(request: CacheRemoteMediaRequest): Promise<MediaCacheEntry> {
    return this.cacheRemoteWithBrowserCache(request);
  }

  async getMediaCacheStats(): Promise<MediaCacheStats> {
    return browserMediaCacheStats();
  }

  async setMediaCacheMaxBytes(request: SetMediaCacheMaxBytesRequest): Promise<void> {
    if (!this.cacheApiAvailable || typeof indexedDB === 'undefined') unsupported('media.set_cache_max_bytes');
    const bytes = request.maxBytes;
    if (typeof bytes !== 'number' || !Number.isSafeInteger(bytes) || bytes < 0) {
      throw new FlareSdkException('invalidParameter', 'maxBytes must be a non-negative integer', 'media.set_cache_max_bytes');
    }
    await setBrowserMediaCacheMaxBytes(bytes);
  }

  async setMediaCacheRoot(_request: SetMediaCacheRootRequest): Promise<void> {
    unsupported('media.set_cache_root');
  }

  async clearMediaCache(): Promise<void> {
    await clearBrowserMediaCache();
  }

  async getUserDownloadSubfolder(): Promise<UserDownloadSubfolderResponse> {
    unsupported('media.user_download_get_subfolder');
  }

  async setUserDownloadSubfolder(_request: SetUserDownloadSubfolderRequest): Promise<void> {
    unsupported('media.user_download_set_subfolder');
  }

  /**
   * Where [downloadKey] was saved in the picked folder, or an empty result when
   * it was never saved there or the file is gone (its record is dropped then, as the native core does). A file the
   * browser saved through its own download flow is not tracked. `interactive: true` (from a click) lets the check ask
   * for read access to the folder; without access the answer is the record, `verified: false`.
   */
  async getUserDownloadSavedPath(request: GetUserDownloadSavedPathRequest): Promise<UserDownloadSavedPathResponse> {
    const key = stringField(request, 'downloadKey');
    const record = await savedDownloadRecord(key);
    if (!record) return {};
    const presence = await savedDownloadPresence(record, request.interactive === true);
    if (presence === 'missing') {
      await forgetSavedDownload(key);
      return {};
    }
    return {
      path: record.directory ? `${record.directory}/${record.fileName}` : record.fileName,
      directory: record.directory,
      fileName: record.fileName,
      savedVia: 'directory',
      verified: presence === 'present',
    };
  }

  async deleteUserDownloadRecord(request: DeleteUserDownloadRecordRequest): Promise<void> {
    await forgetSavedDownload(stringField(request, 'downloadKey'));
  }

  async cancelUserFileDownload(request: CancelUserFileDownloadRequest): Promise<boolean> {
    const key = stringField(request, 'downloadKey');
    const controller = this.downloads.get(key);
    if (!controller) return false;
    controller.abort();
    return true;
  }

  async downloadFileToDownloads(request: DownloadFileToDownloadsRequest): Promise<UserDownloadSavedPathResponse> {
    return this.downloadToUserDirectory(request);
  }

  /**
   * The download location on web: the folder the user picked (browsers with the File System
   * Access API), otherwise the browser's own download folder, which a page cannot see or change.
   */
  async getUserDownloadDirectory(): Promise<UserDownloadDirectory> {
    const picked = await storedDownloadDirectory();
    return {
      directory: picked?.name ?? '',
      defaultDirectory: '',
      ...(picked ? { customDirectory: picked.name } : {}),
      isCustom: picked !== undefined,
      subfolder: '',
      managedByBrowser: picked === undefined,
      supportsPicker: supportsDownloadDirectoryPicker(),
    };
  }

  /** Web can only forget a picked folder here (`directory: null`); pick one with [pickUserDownloadDirectory]. */
  async setUserDownloadDirectory(request: SetUserDownloadDirectoryRequest): Promise<UserDownloadDirectory> {
    const directory = request.directory ?? request.path;
    if (typeof directory === 'string' && directory.trim()) {
      throw new FlareSdkException(
        'invalidParameter',
        'a web page cannot name a folder; call pickUserDownloadDirectory() from a click',
        'media.user_download_set_directory',
      );
    }
    await forgetDownloadDirectory();
    return this.getUserDownloadDirectory();
  }

  /** Lets the user pick the download folder. Call it from a click (the browser requires a gesture). */
  async pickUserDownloadDirectory(): Promise<UserDownloadDirectory> {
    if (!supportsDownloadDirectoryPicker()) {
      throw new FlareSdkException(
        'operation.not_supported',
        'this browser cannot pick a download folder',
        'media.user_download_pick_directory',
      );
    }
    await pickDownloadDirectory();
    return this.getUserDownloadDirectory();
  }

  /**
   * Saves a file to the device: `fileId` (cached copy, else the attachment URL), `sourceUrl`,
   * with `fileName`. Goes into the picked folder when there is one and the browser allows it,
   * otherwise through the browser's download flow (`savedVia`). Pictures fetched here are cached.
   */
  async downloadToUserDirectory(request: DownloadToUserDirectoryRequest): Promise<UserFileDownloadResult> {
    const fileId = stringField(request, 'fileId', 'remoteFileId', 'mediaId');
    const sourceUrl = stringField(request, 'sourceUrl', 'sourceHttpUrl');
    if (!fileId && !sourceUrl) {
      throw new FlareSdkException(
        'invalidParameter',
        'provide fileId or sourceUrl',
        'media.download_to_user_directory',
      );
    }
    const key = stringField(request, 'downloadKey') || fileId || sourceUrl;
    const wanted = sanitizeDownloadFileName(
      stringField(request, 'fileName', 'displayFileName', 'name') ||
        fileNameFromUrl(sourceUrl) ||
        fileId ||
        'download',
    );
    const onProgress =
      typeof request.onProgress === 'function' ? (request.onProgress as WebDownloadProgress) : undefined;

    const controller = new AbortController();
    const cacheAccess = fileId ? beginBrowserMediaAccess(fileId) : undefined;
    this.downloads.set(key, controller);
    try {
      let blob = fileId ? await readBrowserMediaBlob(fileId, cacheAccess?.signal) : undefined;
      const fromCache = blob !== undefined;
      let url = sourceUrl;
      if (!blob) {
        if (!url) {
          const access = await this.inner.getTempDownloadUrl({
            fileId, expiresIn: 3600,
            ...(request.messageId !== undefined ? { messageId: request.messageId } : {}),
            ...(request.conversationId !== undefined ? { conversationId: request.conversationId } : {}),
            ...(request.messageSeq !== undefined ? { messageSeq: request.messageSeq } : {}),
          });
          url = String(access.url ?? access.cdnUrl ?? '').trim();
        }
        if (!url) {
          throw new FlareSdkException(
            'generalError',
            'empty download url from gateway',
            'media.download_to_user_directory',
          );
        }
        try {
          blob = await fetchBlob(url, controller.signal, onProgress);
        } catch (error) {
          if (controller.signal.aborted) throw error;
          // Let the browser stream the URL when the page cannot read or buffer it.
          await forgetSavedDownload(key);
          saveThroughBrowser(url, wanted);
          return this.savedResult(key, '', wanted, 0, false, 'browser');
        }
        if (fileId && !cacheAccess?.signal.aborted && blob.type.startsWith('image/') && blob.size <= CACHE_ENTRY_MAX_BYTES) {
          void cacheBrowserMediaBlob(fileId, blob).catch(() => undefined);
        }
      } else {
        onProgress?.(blob.size, blob.size);
      }
      const named = withExtensionFor(wanted, blob.type);
      const saved = await saveBlobToPickedDirectory(blob, named).catch(() => undefined);
      if (saved) {
        await recordSavedDownload(key, saved).catch(() => undefined);
        return this.savedResult(key, saved.directory, saved.fileName, blob.size, fromCache, 'directory');
      }
      await forgetSavedDownload(key);
      saveThroughBrowser(blob, named);
      return this.savedResult(key, '', named, blob.size, fromCache, 'browser');
    } finally {
      cacheAccess?.finish();
      this.downloads.delete(key);
    }
  }

  private savedResult(
    downloadKey: string,
    directory: string,
    fileName: string,
    sizeBytes: number,
    fromCache: boolean,
    savedVia: 'directory' | 'browser',
  ): UserFileDownloadResult {
    return {
      path: directory ? `${directory}/${fileName}` : fileName,
      directory,
      fileName,
      sizeBytes,
      fromCache,
      downloadKey,
      savedVia,
    };
  }

  private cacheRemoteWithBrowserCache(request: CacheRemoteMediaRequest): Promise<MediaCacheEntry> {
    const fileId = String(request.fileId ?? '').trim();
    if (!fileId) {
      return Promise.reject(new FlareSdkException('invalidParameter', 'fileId is required', 'media.cache_remote'));
    }
    if (!isBrowserMediaCacheAvailable()) {
      return Promise.reject(
        new FlareSdkException('operation.not_supported', 'Cache API is unavailable in this environment', 'media.cache_remote'),
      );
    }
    const pending = this.caching.get(fileId);
    if (pending && !pending.signal.aborted) return pending.result;
    const { signal, finish } = beginBrowserMediaAccess(fileId);
    const result = this.fillBrowserCache(fileId, request, signal).finally(() => {
      finish();
      if (this.caching.get(fileId)?.signal === signal) this.caching.delete(fileId);
    });
    this.caching.set(fileId, { signal, result });
    return result;
  }

  private async fillBrowserCache(fileId: string, request: CacheRemoteMediaRequest, signal: AbortSignal): Promise<MediaCacheEntry> {
    let blob = this.shown.held(fileId)?.blob ?? (await readBrowserMediaBlob(fileId, signal));
    signal.throwIfAborted();
    if (!blob) {
      await this.fillTurn();
      try {
        signal.throwIfAborted();
        blob = await this.download(request, signal);
        signal.throwIfAborted();
      } finally {
        this.endFillTurn();
      }
      // Shown at once; the same bytes go into Cache Storage meanwhile (writes there queue behind one another).
      void cacheBrowserMediaBlob(fileId, blob).catch(() => undefined);
    }
    return {
      fileId,
      localPath: this.shown.show(fileId, blob),
      mimeType: blob.type,
      sizeBytes: blob.size,
      updatedAtMs: Date.now(),
    };
  }

  private async fillTurn(): Promise<void> {
    if (this.downloadingFills < CACHE_FILLS_AT_ONCE) {
      this.downloadingFills += 1;
      return;
    }
    // A finished fill hands its turn over, so the count stays.
    await new Promise<void>((start) => this.waitingFills.push(start));
  }

  private endFillTurn(): void {
    const next = this.waitingFills.pop();
    if (next) next();
    else this.downloadingFills -= 1;
  }

  private async download(request: CacheRemoteMediaRequest, signal: AbortSignal): Promise<Blob> {
    const url = pickDisplayUrlFromResolved(await this.resolveMediaAccess(request));
    signal.throwIfAborted();
    if (!url) {
      throw new FlareSdkException('generalError', 'empty media download url', 'media.cache_remote');
    }
    // One download, kept and shown: the page never fetches the signed URL a second time.
    const response = await fetch(url, { mode: 'cors', credentials: 'omit', signal });
    if (!response.ok) {
      throw new FlareSdkException('generalError', `cache remote media failed: HTTP ${response.status}`, 'media.cache_remote');
    }
    // Presigned URLs are signed for GET only, so the size is checked on the response itself.
    const declared = Number(response.headers.get('content-length'));
    if (Number.isFinite(declared) && declared > CACHE_ENTRY_MAX_BYTES) {
      await response.body?.cancel().catch(() => undefined);
      throw new FlareSdkException('resourceExhausted', `media over ${CACHE_ENTRY_MAX_BYTES} bytes is not cached`, 'media.cache_remote');
    }
    const blob = await response.blob();
    if (blob.size > CACHE_ENTRY_MAX_BYTES) {
      throw new FlareSdkException('resourceExhausted', `media over ${CACHE_ENTRY_MAX_BYTES} bytes is not cached`, 'media.cache_remote');
    }
    return blob;
  }
}
