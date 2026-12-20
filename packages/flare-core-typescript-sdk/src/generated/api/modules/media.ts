/**
 * GENERATED. Do not edit by hand.
 *
 * Module API: `media` — Media access URL and local cache operations.
 */
import type { AttachmentPlan, CloseMediaCacheWatchRequest, CloseMediaCacheWatchResponse, CopyableImageRequest, CopyableImageResponse, DeleteMediaFileResponse, MediaAccessUrl, MediaCacheCommitWait, MediaCacheEntry, MediaCacheStats, MediaCacheWatchSnapshot, MediaResolvedAccess, MediaSavePlanResponse, MediaSavedKeyRequest, MediaSavedKeyResponse, MediaTransferCancellation, MediaTransferRequest, MediaUploadRecovery, MediaUploadRecoveryRequest, MediaUploadResponse, PlanAttachmentsRequest, SaveMessageMediaRequest, SaveMessageMediaResponse, UserDownloadDirectory, UserDownloadSavedPathResponse, UserDownloadSubfolderResponse, UserFileDownloadResult, WaitMediaCacheCommitRequest, WatchMediaCacheRequest } from '../../model';
import type { CacheRemoteMediaRequest, CancelUserFileDownloadRequest, DeleteMediaFileRequest, DeleteUserDownloadRecordRequest, DownloadFileToDownloadsRequest, DownloadToUserDirectoryRequest, GetMediaUrlRequest, GetUserDownloadSavedPathRequest, ResolveAttachmentRequest, ResolveMediaAccessRequest, SetMediaCacheMaxBytesRequest, SetMediaCacheRootRequest, SetUserDownloadDirectoryRequest, SetUserDownloadSubfolderRequest, TempDownloadUrlRequest, UploadBytesRequest, UploadFileRequest } from '../types';

/** Media access URL and local cache operations. */
export interface MediaApi {
  /** uploadFile maps to `flare_media_upload_file` via `ffi-symbol`. Operation: `media.upload_file`. */
  uploadFile(request: UploadFileRequest): Promise<MediaUploadResponse>;
  /** uploadImage maps to `flare_media_upload_image` via `ffi-symbol`. Operation: `media.upload_image`. */
  uploadImage(request: UploadFileRequest): Promise<MediaUploadResponse>;
  /** uploadVideo maps to `flare_media_upload_video` via `ffi-symbol`. Operation: `media.upload_video`. */
  uploadVideo(request: UploadFileRequest): Promise<MediaUploadResponse>;
  /** uploadBytes maps to `flare_media_upload_bytes` via `ffi-symbol`. Operation: `media.upload_bytes`. */
  uploadBytes(request: UploadBytesRequest): Promise<MediaUploadResponse>;
  /** deleteFile maps to `flare_media_delete_file` via `ffi-symbol`. Operation: `media.delete_file`. */
  deleteFile(request: DeleteMediaFileRequest): Promise<DeleteMediaFileResponse>;
  /** getMediaUrl maps to `flare_media_dispatch_json`, dispatch op `get_url`. Operation: `media.get_url`. */
  getMediaUrl(request: GetMediaUrlRequest): Promise<MediaAccessUrl>;
  /** resolveAttachment maps to `flare_media_dispatch_json`, dispatch op `resolve_attachment`. Operation: `media.resolve_attachment`. */
  resolveAttachment(request: ResolveAttachmentRequest): Promise<MediaAccessUrl>;
  /** getTempDownloadUrl maps to `flare_media_dispatch_json`, dispatch op `temp_download_url`. Operation: `media.temp_download_url`. */
  getTempDownloadUrl(request: TempDownloadUrlRequest): Promise<MediaAccessUrl>;
  /** resolveMediaAccess maps to `flare_media_dispatch_json`, dispatch op `resolve_access`. Operation: `media.resolve_access`. */
  resolveMediaAccess(request: ResolveMediaAccessRequest): Promise<MediaResolvedAccess>;
  /** Display-ready URL from resolveMediaAccess (a pure read); call cacheRemoteMedia to keep a remote result. */
  resolveDisplayUrl(request: ResolveMediaAccessRequest): Promise<string>;
  /** cacheRemoteMedia maps to `flare_media_dispatch_json`, dispatch op `cache_remote`. Operation: `media.cache_remote`. */
  cacheRemoteMedia(request: CacheRemoteMediaRequest): Promise<MediaCacheEntry>;
  /** watchCache maps to `flare_media_dispatch_json`, dispatch op `watch_cache`. Operation: `media.watch_cache`. */
  watchCache(request: WatchMediaCacheRequest): Promise<MediaCacheWatchSnapshot>;
  /** waitCacheCommit maps to `flare_media_dispatch_json`, dispatch op `wait_cache_commit`. Operation: `media.wait_cache_commit`. */
  waitCacheCommit(request: WaitMediaCacheCommitRequest): Promise<MediaCacheCommitWait>;
  /** closeCacheWatch maps to `flare_media_dispatch_json`, dispatch op `close_cache_watch`. Operation: `media.close_cache_watch`. */
  closeCacheWatch(request: CloseMediaCacheWatchRequest): Promise<CloseMediaCacheWatchResponse>;
  /** getMediaCacheStats maps to `flare_media_dispatch_json`, dispatch op `cache_stats`. Operation: `media.cache_stats`. */
  getMediaCacheStats(): Promise<MediaCacheStats>;
  /** setMediaCacheMaxBytes maps to `flare_media_dispatch_json`, dispatch op `set_cache_max_bytes`. Operation: `media.set_cache_max_bytes`. */
  setMediaCacheMaxBytes(request: SetMediaCacheMaxBytesRequest): Promise<void>;
  /** setMediaCacheRoot maps to `flare_media_dispatch_json`, dispatch op `set_cache_root`. Operation: `media.set_cache_root`. */
  setMediaCacheRoot(request: SetMediaCacheRootRequest): Promise<void>;
  /** clearMediaCache maps to `flare_media_dispatch_json`, dispatch op `clear_cache`. Operation: `media.clear_cache`. */
  clearMediaCache(): Promise<void>;
  /** getUserDownloadSubfolder maps to `flare_media_dispatch_json`, dispatch op `user_download_get_subfolder`. Operation: `media.user_download_get_subfolder`. */
  getUserDownloadSubfolder(): Promise<UserDownloadSubfolderResponse>;
  /** setUserDownloadSubfolder maps to `flare_media_dispatch_json`, dispatch op `user_download_set_subfolder`. Operation: `media.user_download_set_subfolder`. */
  setUserDownloadSubfolder(request: SetUserDownloadSubfolderRequest): Promise<void>;
  /** getUserDownloadSavedPath maps to `flare_media_dispatch_json`, dispatch op `user_download_get_saved_path`. Operation: `media.user_download_get_saved_path`. */
  getUserDownloadSavedPath(request: GetUserDownloadSavedPathRequest): Promise<UserDownloadSavedPathResponse>;
  /** deleteUserDownloadRecord maps to `flare_media_dispatch_json`, dispatch op `user_download_delete_record`. Operation: `media.user_download_delete_record`. */
  deleteUserDownloadRecord(request: DeleteUserDownloadRecordRequest): Promise<void>;
  /** getUserDownloadDirectory maps to `flare_media_dispatch_json`, dispatch op `user_download_get_directory`. Operation: `media.user_download_get_directory`. */
  getUserDownloadDirectory(): Promise<UserDownloadDirectory>;
  /** setUserDownloadDirectory maps to `flare_media_dispatch_json`, dispatch op `user_download_set_directory`. Operation: `media.user_download_set_directory`. */
  setUserDownloadDirectory(request: SetUserDownloadDirectoryRequest): Promise<UserDownloadDirectory>;
  /** downloadToUserDirectory maps to `flare_media_dispatch_json`, dispatch op `download_to_user_directory`. Operation: `media.download_to_user_directory`. */
  downloadToUserDirectory(request: DownloadToUserDirectoryRequest): Promise<UserFileDownloadResult>;
  /** planAttachments maps to `flare_media_dispatch_json`, dispatch op `flare.media.plan_attachments`. Operation: `flare.media.plan_attachments`. */
  planAttachments(request: PlanAttachmentsRequest): Promise<AttachmentPlan>;
  /** copyableImage maps to `flare_media_dispatch_json`, dispatch op `flare.media.copyable_image`. Operation: `flare.media.copyable_image`. */
  copyableImage(request: CopyableImageRequest): Promise<CopyableImageResponse>;
  /** savePlan maps to `flare_media_dispatch_json`, dispatch op `save_plan`. Operation: `media.save_plan`. */
  savePlan(request: SaveMessageMediaRequest): Promise<MediaSavePlanResponse>;
  /** saveMessageMedia maps to `flare_media_dispatch_json`, dispatch op `save_message_media`. Operation: `media.save_message_media`. */
  saveMessageMedia(request: SaveMessageMediaRequest): Promise<SaveMessageMediaResponse>;
  /** savedKey maps to `flare_media_dispatch_json`, dispatch op `saved_key`. Operation: `media.saved_key`. */
  savedKey(request: MediaSavedKeyRequest): Promise<MediaSavedKeyResponse>;
  /** uploadRecovery maps to `flare_media_dispatch_json`, dispatch op `upload_recovery`. Operation: `media.upload_recovery`. */
  uploadRecovery(request: MediaUploadRecoveryRequest): Promise<MediaUploadRecovery>;
  /** cancelUpload maps to `flare_media_dispatch_json`, dispatch op `cancel_upload`. Operation: `media.cancel_upload`. */
  cancelUpload(request: MediaTransferRequest): Promise<MediaTransferCancellation>;
  /** cancelTransfer maps to `flare_media_dispatch_json`, dispatch op `cancel_transfer`. Operation: `media.cancel_transfer`. */
  cancelTransfer(request: MediaTransferRequest): Promise<MediaTransferCancellation>;
  /** cancelUserFileDownload maps to `flare_media_cancel_user_file_download` via `ffi-symbol`. Operation: `media.cancel_user_file_download`. */
  cancelUserFileDownload(request: CancelUserFileDownloadRequest): Promise<boolean>;
  /** downloadFileToDownloads maps to `flare_media_download_file_to_downloads` via `ffi-symbol`. Operation: `media.download_file_to_downloads`. */
  downloadFileToDownloads(request: DownloadFileToDownloadsRequest): Promise<UserDownloadSavedPathResponse>;
}
