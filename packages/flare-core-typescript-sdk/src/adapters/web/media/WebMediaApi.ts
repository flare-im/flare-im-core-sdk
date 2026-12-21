import type { MediaApi } from '../../../generated/api/modules/media';
import type {
  AttachmentPlan,
  CloseMediaCacheWatchRequest,
  CloseMediaCacheWatchResponse,
  CopyableImageRequest,
  CopyableImageResponse,
  MediaCacheCommitWait,
  MediaCacheWatchSnapshot,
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
  WaitMediaCacheCommitRequest,
  WatchMediaCacheRequest,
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
  type BrowserMediaScope,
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
  downloadedImageType,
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
import {
  CACHE_ENTRY_MAX_BYTES, downloadBrowserMedia, pickDisplayUrlFromResolved,
  withBrowserMediaMessageReference, type BrowserMediaMessageLookup,
} from './webMediaHelpers';
import { browserMediaScopeProviders } from './browserMediaScopeProvider';

const WEB_CACHE_UNSUPPORTED =
  'Native media cache is disabled on web/wasm. Use resolveMediaAccess(), resolveDisplayUrl(), or cacheRemoteMedia() with browser Cache API.';

function unsupported(operation: string): never {
  throw new FlareSdkException('operation.not_supported', WEB_CACHE_UNSUPPORTED, operation);
}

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
  readonly #scopeProvider: (() => BrowserMediaScope | undefined) | undefined;

  private constructor(private readonly inner: MediaApi, private readonly lookupMessage?: BrowserMediaMessageLookup) {
    this.#scopeProvider = browserMediaScopeProviders.get(inner);
  }

  #cacheScope(operation: string): BrowserMediaScope | undefined {
    const scope = this.#scopeProvider?.();
    if (this.#scopeProvider && (!scope || scope.signal.aborted)) {
      throw new FlareSdkException('notConnected', 'browser media session is unavailable', operation);
    }
    return scope;
  }

  async #messageReference(
    request: CacheRemoteMediaRequest, scope: BrowserMediaScope | undefined, operation: string,
  ): Promise<CacheRemoteMediaRequest> {
    const lookup = this.lookupMessage;
    if (!lookup) return request;
    const fileId = stringField(request, 'fileId');
    const messageId = stringField(request, 'messageId');
    scope?.rememberMessageFile(messageId, fileId);
    return withBrowserMediaMessageReference(request, async id => {
      const result = await lookup(id);
      scope?.signal.throwIfAborted();
      if (scope && (!result.message || result.message.isRecalled)) {
        throw new FlareSdkException('permissionDenied', 'the media message is unavailable', operation);
      }
      if (result.message) {
        scope?.rememberMessageFile(result.message.serverId ?? '', fileId);
        scope?.rememberMessageFile(result.message.clientMsgId ?? '', fileId);
      }
      return result;
    });
  }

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

  static fromInner(inner: MediaApi, lookupMessage?: BrowserMediaMessageLookup): WebMediaApi {
    return new WebMediaApi(inner, lookupMessage);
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

  async watchCache(request: WatchMediaCacheRequest): Promise<MediaCacheWatchSnapshot> {
    return this.inner.watchCache(request);
  }

  async waitCacheCommit(request: WaitMediaCacheCommitRequest): Promise<MediaCacheCommitWait> {
    return this.inner.waitCacheCommit(request);
  }

  async closeCacheWatch(request: CloseMediaCacheWatchRequest): Promise<CloseMediaCacheWatchResponse> {
    return this.inner.closeCacheWatch(request);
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
    const scope = this.#cacheScope('media.get_url');
    const reference = await this.#messageReference(request, scope, 'media.get_url');
    scope?.signal.throwIfAborted();
    const result = await (this.lookupMessage ? this.inner.getMediaUrl(reference) : this.inner.getTempDownloadUrl(reference));
    scope?.signal.throwIfAborted();
    return result;
  }

  /** Pure read: never caches. Call [cacheRemoteMedia] to keep a remote result for next time. */
  async resolveMediaAccess(request: ResolveMediaAccessRequest): Promise<MediaResolvedAccess> {
    const scope = this.#cacheScope('media.resolve_access');
    const reference = await this.#messageReference(request, scope, 'media.resolve_access');
    scope?.signal.throwIfAborted();
    const resolved = await this.inner.resolveMediaAccess(reference);
    scope?.signal.throwIfAborted();
    return resolved;
  }

  /**
   * The address of this page's copy of [fileId] once [cacheRemoteMedia] has kept it, answered at
   * once (a remount draws the picture in its first frame); undefined until then.
   */
  cachedDisplayUrl(fileId: string): string | undefined {
    const scope = this.#scopeProvider?.();
    if (this.#scopeProvider && (!scope || scope.signal.aborted)) return undefined;
    return this.shown.get(fileId.trim(), scope);
  }

  /**
   * A URL an `<img>`/`<video>` can load: the cached copy (`blob:`) when there is one, else the
   * signed URL. Never caches: [cacheRemoteMedia] keeps a file and answers its `blob:` address.
   * Release a `blob:` URL with [revokeDisplayUrl] when it is no longer shown.
   */
  async resolveDisplayUrl(request: ResolveMediaAccessRequest): Promise<string> {
    const scope = this.#cacheScope('media.resolve_display_url');
    const fileId = String(request.fileId ?? '').trim();
    const shown = fileId ? this.shown.get(fileId, scope) : undefined;
    if (shown) return shown;
    if (fileId) {
      const access = beginBrowserMediaAccess(fileId, scope);
      try {
        const cached = await readBrowserMediaBlob(fileId, access.signal, scope);
        access.signal.throwIfAborted();
        if (cached) return this.shown.show(fileId, cached, scope);
      } finally {
        access.finish();
      }
    }
    const resolved = await this.resolveMediaAccess(request);
    scope?.signal.throwIfAborted();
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
    const operation = 'media.download_to_user_directory';
    const scope = this.#cacheScope(operation);
    if (request.targetDirectory != null) {
      throw new FlareSdkException('capabilityUnavailable', 'a web page cannot write to a native path', operation);
    }
    if (request.requireImage != null && typeof request.requireImage !== 'boolean') {
      throw new FlareSdkException('invalidParameter', 'requireImage must be a boolean', operation);
    }
    const requireImage = request.requireImage === true;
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
    const cacheAccess = fileId ? beginBrowserMediaAccess(fileId, scope) : undefined;
    const signal = scope ? AbortSignal.any([scope.signal, controller.signal]) : controller.signal;
    this.downloads.set(key, controller);
    try {
      let blob = fileId ? await readBrowserMediaBlob(fileId, cacheAccess?.signal, scope) : undefined;
      signal.throwIfAborted();
      const fromCache = blob !== undefined;
      let url = sourceUrl;
      if (!blob) {
        if (!url) {
          const access = await this.getTempDownloadUrl({
            fileId, expiresIn: 3600,
            ...(request.messageId !== undefined ? { messageId: request.messageId } : {}),
            ...(request.conversationId !== undefined ? { conversationId: request.conversationId } : {}),
            ...(request.messageSeq !== undefined ? { messageSeq: request.messageSeq } : {}),
          });
          signal.throwIfAborted();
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
          blob = await fetchBlob(url, signal, onProgress);
        } catch (error) {
          if (signal.aborted) throw error;
          if (requireImage) {
            throw new FlareSdkException('operationFailed', 'could not read the original image', operation);
          }
          // Let the browser stream the URL when the page cannot read or buffer it.
          await forgetSavedDownload(key);
          signal.throwIfAborted();
          saveThroughBrowser(url, wanted);
          return this.savedResult(key, '', wanted, 0, false, 'browser');
        }
      } else {
        onProgress?.(blob.size, blob.size);
      }
      signal.throwIfAborted();
      let named = withExtensionFor(wanted, blob.type);
      if (requireImage) {
        const format = await downloadedImageType(blob);
        signal.throwIfAborted();
        if (!format) {
          throw new FlareSdkException('invalidParameter', 'downloaded bytes are not a recognized image', operation);
        }
        named = `${wanted.replace(/\.[A-Za-z0-9]{1,8}$/, '')}.${format.extension}`;
        if (blob.type !== format.mime) blob = blob.slice(0, blob.size, format.mime);
      }
      if (!fromCache && fileId && !cacheAccess?.signal.aborted && blob.type.startsWith('image/') && blob.size <= CACHE_ENTRY_MAX_BYTES) {
        void cacheBrowserMediaBlob(fileId, blob, scope, cacheAccess?.signal).catch(() => undefined);
      }
      const saved = await saveBlobToPickedDirectory(blob, named).catch(() => undefined);
      signal.throwIfAborted();
      if (saved) {
        await recordSavedDownload(key, saved).catch(() => undefined);
        signal.throwIfAborted();
        return this.savedResult(key, saved.directory, saved.fileName, blob.size, fromCache, 'directory');
      }
      await forgetSavedDownload(key);
      signal.throwIfAborted();
      saveThroughBrowser(blob, named);
      return this.savedResult(key, '', named, blob.size, fromCache, 'browser');
    } finally {
      cacheAccess?.finish();
      if (this.downloads.get(key) === controller) this.downloads.delete(key);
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
    const scope = this.#cacheScope('media.cache_remote');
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
    const { signal, finish } = beginBrowserMediaAccess(fileId, scope);
    const result = this.fillBrowserCache(fileId, request, signal, scope).finally(() => {
      finish();
      if (this.caching.get(fileId)?.signal === signal) this.caching.delete(fileId);
    });
    this.caching.set(fileId, { signal, result });
    return result;
  }

  private async fillBrowserCache(
    fileId: string, request: CacheRemoteMediaRequest, signal: AbortSignal, scope: BrowserMediaScope | undefined,
  ): Promise<MediaCacheEntry> {
    let blob = this.shown.held(fileId, scope)?.blob ?? (await readBrowserMediaBlob(fileId, signal, scope));
    signal.throwIfAborted();
    if (!blob) {
      await this.fillTurn();
      try {
        signal.throwIfAborted();
        blob = await downloadBrowserMedia(() => this.resolveMediaAccess(request), signal, 'media.cache_remote');
        signal.throwIfAborted();
      } finally {
        this.endFillTurn();
      }
      // Shown at once; the same bytes go into Cache Storage meanwhile (writes there queue behind one another).
      void cacheBrowserMediaBlob(fileId, blob, scope, signal).catch(() => undefined);
    }
    return {
      fileId,
      localPath: this.shown.show(fileId, blob, scope),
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

}
