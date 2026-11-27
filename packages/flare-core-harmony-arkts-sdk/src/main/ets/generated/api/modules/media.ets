// GENERATED. Do not edit by hand.
import { ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, ExtensionEvent, LifecycleEvent, MediaSavePlanResponse, MediaSavedKeyRequest, MediaSavedKeyResponse, MediaTransferCancellation, MediaTransferRequest, MediaUploadRecovery, MediaUploadRecoveryRequest, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, SaveMessageMediaRequest, SaveMessageMediaResponse, ServerClockResponse, SyncEvent, TypingAggregateEvent, TypingEvent, ViewUpdate } from '../../model';

/** Media access URL and local cache operations. */
export interface MediaApi {
  uploadFile(request: Record<string, Object>): Promise<Record<string, Object>>;
  uploadImage(request: Record<string, Object>): Promise<Record<string, Object>>;
  uploadVideo(request: Record<string, Object>): Promise<Record<string, Object>>;
  uploadBytes(request: Record<string, Object>): Promise<Record<string, Object>>;
  deleteFile(request: Record<string, Object>): Promise<Record<string, Object>>;
  getMediaUrl(request: Record<string, Object>): Promise<Record<string, Object>>;
  resolveAttachment(request: Record<string, Object>): Promise<Record<string, Object>>;
  getTempDownloadUrl(request: Record<string, Object>): Promise<Record<string, Object>>;
  resolveMediaAccess(request: Record<string, Object>): Promise<Record<string, Object>>;
  cacheRemoteMedia(request: Record<string, Object>): Promise<Record<string, Object>>;
  getMediaCacheStats(): Promise<Record<string, Object>>;
  setMediaCacheMaxBytes(request: Record<string, Object>): Promise<void>;
  setMediaCacheRoot(request: Record<string, Object>): Promise<void>;
  clearMediaCache(): Promise<void>;
  getUserDownloadSubfolder(): Promise<Record<string, Object>>;
  setUserDownloadSubfolder(request: Record<string, Object>): Promise<void>;
  getUserDownloadSavedPath(request: Record<string, Object>): Promise<Record<string, Object>>;
  deleteUserDownloadRecord(request: Record<string, Object>): Promise<void>;
  getUserDownloadDirectory(): Promise<Record<string, Object>>;
  setUserDownloadDirectory(request: Record<string, Object>): Promise<Record<string, Object>>;
  downloadToUserDirectory(request: Record<string, Object>): Promise<Record<string, Object>>;
  savePlan(request: SaveMessageMediaRequest): Promise<MediaSavePlanResponse>;
  saveMessageMedia(request: SaveMessageMediaRequest): Promise<SaveMessageMediaResponse>;
  savedKey(request: MediaSavedKeyRequest): Promise<MediaSavedKeyResponse>;
  uploadRecovery(request: MediaUploadRecoveryRequest): Promise<MediaUploadRecovery>;
  cancelUpload(request: MediaTransferRequest): Promise<MediaTransferCancellation>;
  cancelTransfer(request: MediaTransferRequest): Promise<MediaTransferCancellation>;
  cancelUserFileDownload(request: Record<string, Object>): Promise<boolean>;
  downloadFileToDownloads(request: Record<string, Object>): Promise<Record<string, Object>>;
}
