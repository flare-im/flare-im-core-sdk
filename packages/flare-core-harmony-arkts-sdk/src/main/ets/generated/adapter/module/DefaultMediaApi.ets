// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/BridgeContract';
import type { MediaApi } from '../../api/modules/media';
import type { AttachmentPlan, CloseMediaCacheWatchRequest, CloseMediaCacheWatchResponse, CopyableImageRequest, CopyableImageResponse, DeleteMediaFileResponse, MediaAccessUrl, MediaCacheCommitWait, MediaCacheEntry, MediaCacheStats, MediaCacheWatchSnapshot, MediaResolvedAccess, MediaSavePlanResponse, MediaSavedKeyRequest, MediaSavedKeyResponse, MediaTransferCancellation, MediaTransferRequest, MediaUploadRecovery, MediaUploadRecoveryRequest, MediaUploadResponse, PlanAttachmentsRequest, SaveMessageMediaRequest, SaveMessageMediaResponse, UserDownloadDirectory, UserDownloadSavedPathResponse, UserDownloadSubfolderResponse, UserFileDownloadResult, WaitMediaCacheCommitRequest, WatchMediaCacheRequest } from '../../model';
import { invokeBool, invokeMap, invokeVoid } from '../codec/NativeInvoke';
import { attachmentPlanFromJson, closeMediaCacheWatchRequestToMap, closeMediaCacheWatchResponseFromJson, copyableImageRequestToMap, copyableImageResponseFromJson, deleteMediaFileResponseFromJson, mediaAccessUrlFromJson, mediaCacheCommitWaitFromJson, mediaCacheEntryFromJson, mediaCacheStatsFromJson, mediaCacheWatchSnapshotFromJson, mediaResolvedAccessFromJson, mediaSavePlanResponseFromJson, mediaSavedKeyRequestToMap, mediaSavedKeyResponseFromJson, mediaTransferCancellationFromJson, mediaTransferRequestToMap, mediaUploadRecoveryFromJson, mediaUploadRecoveryRequestToMap, mediaUploadResponseFromJson, planAttachmentsRequestToMap, saveMessageMediaRequestToMap, saveMessageMediaResponseFromJson, userDownloadDirectoryFromJson, userDownloadSavedPathResponseFromJson, userDownloadSubfolderResponseFromJson, userFileDownloadResultFromJson, waitMediaCacheCommitRequestToMap, watchMediaCacheRequestToMap } from '../codec/WireCodec';

export class DefaultMediaApi implements MediaApi {
  constructor(private readonly bridge: NativeBridge) {}

  async uploadFile(request: Record<string, Object>): Promise<MediaUploadResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUploadFile, request);
    return mediaUploadResponseFromJson(raw);
  }

  async uploadImage(request: Record<string, Object>): Promise<MediaUploadResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUploadImage, request);
    return mediaUploadResponseFromJson(raw);
  }

  async uploadVideo(request: Record<string, Object>): Promise<MediaUploadResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUploadVideo, request);
    return mediaUploadResponseFromJson(raw);
  }

  async uploadBytes(request: Record<string, Object>): Promise<MediaUploadResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUploadBytes, request);
    return mediaUploadResponseFromJson(raw);
  }

  async deleteFile(request: Record<string, Object>): Promise<DeleteMediaFileResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaDeleteFile, request);
    return deleteMediaFileResponseFromJson(raw);
  }

  async getMediaUrl(request: Record<string, Object>): Promise<MediaAccessUrl> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaGetUrl, request);
    return mediaAccessUrlFromJson(raw);
  }

  async resolveAttachment(request: Record<string, Object>): Promise<MediaAccessUrl> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaResolveAttachment, request);
    return mediaAccessUrlFromJson(raw);
  }

  async getTempDownloadUrl(request: Record<string, Object>): Promise<MediaAccessUrl> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaTempDownloadUrl, request);
    return mediaAccessUrlFromJson(raw);
  }

  async resolveMediaAccess(request: Record<string, Object>): Promise<MediaResolvedAccess> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaResolveAccess, request);
    return mediaResolvedAccessFromJson(raw);
  }

  async cacheRemoteMedia(request: Record<string, Object>): Promise<MediaCacheEntry> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaCacheRemote, request);
    return mediaCacheEntryFromJson(raw);
  }

  async watchCache(request: WatchMediaCacheRequest): Promise<MediaCacheWatchSnapshot> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaWatchCache, watchMediaCacheRequestToMap(request));
    return mediaCacheWatchSnapshotFromJson(raw);
  }

  async waitCacheCommit(request: WaitMediaCacheCommitRequest): Promise<MediaCacheCommitWait> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaWaitCacheCommit, waitMediaCacheCommitRequestToMap(request));
    return mediaCacheCommitWaitFromJson(raw);
  }

  async closeCacheWatch(request: CloseMediaCacheWatchRequest): Promise<CloseMediaCacheWatchResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaCloseCacheWatch, closeMediaCacheWatchRequestToMap(request));
    return closeMediaCacheWatchResponseFromJson(raw);
  }

  async getMediaCacheStats(): Promise<MediaCacheStats> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaCacheStats);
    return mediaCacheStatsFromJson(raw);
  }

  async setMediaCacheMaxBytes(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaSetCacheMaxBytes, request);
  }

  async setMediaCacheRoot(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaSetCacheRoot, request);
  }

  async clearMediaCache(): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaClearCache);
  }

  async getUserDownloadSubfolder(): Promise<UserDownloadSubfolderResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUserDownloadGetSubfolder);
    return userDownloadSubfolderResponseFromJson(raw);
  }

  async setUserDownloadSubfolder(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaUserDownloadSetSubfolder, request);
  }

  async getUserDownloadSavedPath(request: Record<string, Object>): Promise<UserDownloadSavedPathResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUserDownloadGetSavedPath, request);
    return userDownloadSavedPathResponseFromJson(raw);
  }

  async deleteUserDownloadRecord(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaUserDownloadDeleteRecord, request);
  }

  async getUserDownloadDirectory(): Promise<UserDownloadDirectory> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUserDownloadGetDirectory);
    return userDownloadDirectoryFromJson(raw);
  }

  async setUserDownloadDirectory(request: Record<string, Object>): Promise<UserDownloadDirectory> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUserDownloadSetDirectory, request);
    return userDownloadDirectoryFromJson(raw);
  }

  async downloadToUserDirectory(request: Record<string, Object>): Promise<UserFileDownloadResult> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaDownloadToUserDirectory, request);
    return userFileDownloadResultFromJson(raw);
  }

  async planAttachments(request: PlanAttachmentsRequest): Promise<AttachmentPlan> {
    const raw = await invokeMap(this.bridge, NativeCallMap.flareMediaPlanAttachments, planAttachmentsRequestToMap(request));
    return attachmentPlanFromJson(raw);
  }

  async copyableImage(request: CopyableImageRequest): Promise<CopyableImageResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.flareMediaCopyableImage, copyableImageRequestToMap(request));
    return copyableImageResponseFromJson(raw);
  }

  async savePlan(request: SaveMessageMediaRequest): Promise<MediaSavePlanResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaSavePlan, saveMessageMediaRequestToMap(request));
    return mediaSavePlanResponseFromJson(raw);
  }

  async saveMessageMedia(request: SaveMessageMediaRequest): Promise<SaveMessageMediaResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaSaveMessageMedia, saveMessageMediaRequestToMap(request));
    return saveMessageMediaResponseFromJson(raw);
  }

  async savedKey(request: MediaSavedKeyRequest): Promise<MediaSavedKeyResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaSavedKey, mediaSavedKeyRequestToMap(request));
    return mediaSavedKeyResponseFromJson(raw);
  }

  async uploadRecovery(request: MediaUploadRecoveryRequest): Promise<MediaUploadRecovery> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUploadRecovery, mediaUploadRecoveryRequestToMap(request));
    return mediaUploadRecoveryFromJson(raw);
  }

  async cancelUpload(request: MediaTransferRequest): Promise<MediaTransferCancellation> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaCancelUpload, mediaTransferRequestToMap(request));
    return mediaTransferCancellationFromJson(raw);
  }

  async cancelTransfer(request: MediaTransferRequest): Promise<MediaTransferCancellation> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaCancelTransfer, mediaTransferRequestToMap(request));
    return mediaTransferCancellationFromJson(raw);
  }

  async cancelUserFileDownload(request: Record<string, Object>): Promise<boolean> {
    return await invokeBool(this.bridge, NativeCallMap.mediaCancelUserFileDownload, request);
  }

  async downloadFileToDownloads(request: Record<string, Object>): Promise<UserDownloadSavedPathResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaDownloadFileToDownloads, request);
    return userDownloadSavedPathResponseFromJson(raw);
  }
}
