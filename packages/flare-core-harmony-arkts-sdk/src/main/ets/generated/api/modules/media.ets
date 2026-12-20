// GENERATED. Do not edit by hand.
import { AttachmentPlan, CloseMediaCacheWatchRequest, CloseMediaCacheWatchResponse, ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, CopyableImageRequest, CopyableImageResponse, DeleteMediaFileResponse, ExtensionEvent, LifecycleEvent, MediaAccessUrl, MediaCacheCommitWait, MediaCacheEntry, MediaCacheStats, MediaCacheWatchSnapshot, MediaResolvedAccess, MediaSavePlanResponse, MediaSavedKeyRequest, MediaSavedKeyResponse, MediaTransferCancellation, MediaTransferRequest, MediaUploadRecovery, MediaUploadRecoveryRequest, MediaUploadResponse, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, NotificationSettingsUpdatedEvent, PlanAttachmentsRequest, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, SaveMessageMediaRequest, SaveMessageMediaResponse, ServerClockResponse, SyncEvent, TypingAggregateEvent, TypingEvent, UserDownloadDirectory, UserDownloadSavedPathResponse, UserDownloadSubfolderResponse, UserFileDownloadResult, ViewUpdate, WaitMediaCacheCommitRequest, WatchMediaCacheRequest } from '../../model';

/** Media access URL and local cache operations. */
export interface MediaApi {
  uploadFile(request: Record<string, Object>): Promise<MediaUploadResponse>;
  uploadImage(request: Record<string, Object>): Promise<MediaUploadResponse>;
  uploadVideo(request: Record<string, Object>): Promise<MediaUploadResponse>;
  uploadBytes(request: Record<string, Object>): Promise<MediaUploadResponse>;
  deleteFile(request: Record<string, Object>): Promise<DeleteMediaFileResponse>;
  getMediaUrl(request: Record<string, Object>): Promise<MediaAccessUrl>;
  resolveAttachment(request: Record<string, Object>): Promise<MediaAccessUrl>;
  getTempDownloadUrl(request: Record<string, Object>): Promise<MediaAccessUrl>;
  resolveMediaAccess(request: Record<string, Object>): Promise<MediaResolvedAccess>;
  cacheRemoteMedia(request: Record<string, Object>): Promise<MediaCacheEntry>;
  watchCache(request: WatchMediaCacheRequest): Promise<MediaCacheWatchSnapshot>;
  waitCacheCommit(request: WaitMediaCacheCommitRequest): Promise<MediaCacheCommitWait>;
  closeCacheWatch(request: CloseMediaCacheWatchRequest): Promise<CloseMediaCacheWatchResponse>;
  getMediaCacheStats(): Promise<MediaCacheStats>;
  setMediaCacheMaxBytes(request: Record<string, Object>): Promise<void>;
  setMediaCacheRoot(request: Record<string, Object>): Promise<void>;
  clearMediaCache(): Promise<void>;
  getUserDownloadSubfolder(): Promise<UserDownloadSubfolderResponse>;
  setUserDownloadSubfolder(request: Record<string, Object>): Promise<void>;
  getUserDownloadSavedPath(request: Record<string, Object>): Promise<UserDownloadSavedPathResponse>;
  deleteUserDownloadRecord(request: Record<string, Object>): Promise<void>;
  getUserDownloadDirectory(): Promise<UserDownloadDirectory>;
  setUserDownloadDirectory(request: Record<string, Object>): Promise<UserDownloadDirectory>;
  downloadToUserDirectory(request: Record<string, Object>): Promise<UserFileDownloadResult>;
  planAttachments(request: PlanAttachmentsRequest): Promise<AttachmentPlan>;
  copyableImage(request: CopyableImageRequest): Promise<CopyableImageResponse>;
  savePlan(request: SaveMessageMediaRequest): Promise<MediaSavePlanResponse>;
  saveMessageMedia(request: SaveMessageMediaRequest): Promise<SaveMessageMediaResponse>;
  savedKey(request: MediaSavedKeyRequest): Promise<MediaSavedKeyResponse>;
  uploadRecovery(request: MediaUploadRecoveryRequest): Promise<MediaUploadRecovery>;
  cancelUpload(request: MediaTransferRequest): Promise<MediaTransferCancellation>;
  cancelTransfer(request: MediaTransferRequest): Promise<MediaTransferCancellation>;
  cancelUserFileDownload(request: Record<string, Object>): Promise<boolean>;
  downloadFileToDownloads(request: Record<string, Object>): Promise<UserDownloadSavedPathResponse>;
}
