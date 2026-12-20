// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/bridge_contract';
import type { MediaApi } from '../../api/modules/media';
import { AttachmentPlan, CloseMediaCacheWatchRequest, CloseMediaCacheWatchResponse, CopyableImageRequest, CopyableImageResponse, DeleteMediaFileResponse, MediaAccessUrl, MediaCacheCommitWait, MediaCacheEntry, MediaCacheStats, MediaCacheWatchSnapshot, MediaResolvedAccess, MediaSavePlanResponse, MediaSavedKeyRequest, MediaSavedKeyResponse, MediaTransferCancellation, MediaTransferRequest, MediaUploadRecovery, MediaUploadRecoveryRequest, MediaUploadResponse, PlanAttachmentsRequest, SaveMessageMediaRequest, SaveMessageMediaResponse, UserDownloadDirectory, UserDownloadSavedPathResponse, UserDownloadSubfolderResponse, UserFileDownloadResult, WaitMediaCacheCommitRequest, WatchMediaCacheRequest } from '../../model';
import { FlareSdkException } from '../../bridge/flareSdkException';
import { pickDisplayUrlFromResolved } from '../media/mediaAccess';
import { invokeBool, invokeConversation, invokeConversationTimelineSnapshot, invokeHomeTimelineSnapshot, invokeList, invokeListConversations, invokeListMessages, invokeMap, invokeMessage, invokeSendAck, invokeVoid, sdkErrorPayloadFromError, withoutNullFields } from '../codec/nativeInvoke';
import { closeMediaCacheWatchRequestToMap, closeMediaCacheWatchResponseFromJson, conversationFromJson, copyableImageRequestToMap, deleteMediaFileResponseFromJson, listConversationsResponseFromJson, listMessagesResponseFromJson, listOfMaps, mediaAccessUrlFromJson, mediaCacheCommitWaitFromJson, mediaCacheEntryFromJson, mediaCacheStatsFromJson, mediaCacheWatchSnapshotFromJson, mediaResolvedAccessFromJson, mediaSavedKeyRequestToMap, mediaTransferRequestToMap, mediaUploadRecoveryRequestToMap, mediaUploadResponseFromJson, messageFromJson, planAttachmentsRequestToMap, saveMessageMediaRequestToMap, sendAckFromJson, sendMessageRequestToMap, userDownloadDirectoryFromJson, userDownloadSavedPathResponseFromJson, userDownloadSubfolderResponseFromJson, userFileDownloadResultFromJson, waitMediaCacheCommitRequestToMap, watchMediaCacheRequestToMap } from '../codec/wireCodec';

export class DefaultMediaApi implements MediaApi {
  constructor(private readonly bridge: NativeBridge) {}

  async uploadFile(request: Record<string, unknown>): Promise<MediaUploadResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUploadFile, request);
    return mediaUploadResponseFromJson(raw);
  }

  async uploadImage(request: Record<string, unknown>): Promise<MediaUploadResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUploadImage, request);
    return mediaUploadResponseFromJson(raw);
  }

  async uploadVideo(request: Record<string, unknown>): Promise<MediaUploadResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUploadVideo, request);
    return mediaUploadResponseFromJson(raw);
  }

  async uploadBytes(request: Record<string, unknown>): Promise<MediaUploadResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUploadBytes, request);
    return mediaUploadResponseFromJson(raw);
  }

  async deleteFile(request: Record<string, unknown>): Promise<DeleteMediaFileResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaDeleteFile, request);
    return deleteMediaFileResponseFromJson(raw);
  }

  async getMediaUrl(request: Record<string, unknown>): Promise<MediaAccessUrl> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaGetUrl, request);
    return mediaAccessUrlFromJson(raw);
  }

  async resolveAttachment(request: Record<string, unknown>): Promise<MediaAccessUrl> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaResolveAttachment, request);
    return mediaAccessUrlFromJson(raw);
  }

  async getTempDownloadUrl(request: Record<string, unknown>): Promise<MediaAccessUrl> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaTempDownloadUrl, request);
    return mediaAccessUrlFromJson(raw);
  }

  async resolveMediaAccess(request: Record<string, unknown>): Promise<MediaResolvedAccess> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaResolveAccess, request);
    return mediaResolvedAccessFromJson(raw);
  }

  async cacheRemoteMedia(request: Record<string, unknown>): Promise<MediaCacheEntry> {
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

  async setMediaCacheMaxBytes(request: Record<string, unknown>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaSetCacheMaxBytes, request);
  }

  async setMediaCacheRoot(request: Record<string, unknown>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaSetCacheRoot, request);
  }

  async clearMediaCache(): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaClearCache);
  }

  async getUserDownloadSubfolder(): Promise<UserDownloadSubfolderResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUserDownloadGetSubfolder);
    return userDownloadSubfolderResponseFromJson(raw);
  }

  async setUserDownloadSubfolder(request: Record<string, unknown>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaUserDownloadSetSubfolder, request);
  }

  async getUserDownloadSavedPath(request: Record<string, unknown>): Promise<UserDownloadSavedPathResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUserDownloadGetSavedPath, request);
    return userDownloadSavedPathResponseFromJson(raw);
  }

  async deleteUserDownloadRecord(request: Record<string, unknown>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.mediaUserDownloadDeleteRecord, request);
  }

  async getUserDownloadDirectory(): Promise<UserDownloadDirectory> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUserDownloadGetDirectory);
    return userDownloadDirectoryFromJson(raw);
  }

  async setUserDownloadDirectory(request: Record<string, unknown>): Promise<UserDownloadDirectory> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaUserDownloadSetDirectory, request);
    return userDownloadDirectoryFromJson(raw);
  }

  async downloadToUserDirectory(request: Record<string, unknown>): Promise<UserFileDownloadResult> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaDownloadToUserDirectory, request);
    return userFileDownloadResultFromJson(raw);
  }

  async planAttachments(request: PlanAttachmentsRequest): Promise<AttachmentPlan> {
    return await invokeMap(this.bridge, NativeCallMap.flareMediaPlanAttachments, planAttachmentsRequestToMap(request)) as unknown as AttachmentPlan;
  }

  async copyableImage(request: CopyableImageRequest): Promise<CopyableImageResponse> {
    return await invokeMap(this.bridge, NativeCallMap.flareMediaCopyableImage, copyableImageRequestToMap(request)) as unknown as CopyableImageResponse;
  }

  async savePlan(request: SaveMessageMediaRequest): Promise<MediaSavePlanResponse> {
    return await invokeMap(this.bridge, NativeCallMap.mediaSavePlan, saveMessageMediaRequestToMap(request)) as unknown as MediaSavePlanResponse;
  }

  async saveMessageMedia(request: SaveMessageMediaRequest): Promise<SaveMessageMediaResponse> {
    return await invokeMap(this.bridge, NativeCallMap.mediaSaveMessageMedia, saveMessageMediaRequestToMap(request)) as unknown as SaveMessageMediaResponse;
  }

  async savedKey(request: MediaSavedKeyRequest): Promise<MediaSavedKeyResponse> {
    return await invokeMap(this.bridge, NativeCallMap.mediaSavedKey, mediaSavedKeyRequestToMap(request)) as unknown as MediaSavedKeyResponse;
  }

  async uploadRecovery(request: MediaUploadRecoveryRequest): Promise<MediaUploadRecovery> {
    return await invokeMap(this.bridge, NativeCallMap.mediaUploadRecovery, mediaUploadRecoveryRequestToMap(request)) as unknown as MediaUploadRecovery;
  }

  async cancelUpload(request: MediaTransferRequest): Promise<MediaTransferCancellation> {
    return await invokeMap(this.bridge, NativeCallMap.mediaCancelUpload, mediaTransferRequestToMap(request)) as unknown as MediaTransferCancellation;
  }

  async cancelTransfer(request: MediaTransferRequest): Promise<MediaTransferCancellation> {
    return await invokeMap(this.bridge, NativeCallMap.mediaCancelTransfer, mediaTransferRequestToMap(request)) as unknown as MediaTransferCancellation;
  }

  async cancelUserFileDownload(request: Record<string, unknown>): Promise<boolean> {
    return await invokeBool(this.bridge, NativeCallMap.mediaCancelUserFileDownload, request);
  }

  async downloadFileToDownloads(request: Record<string, unknown>): Promise<UserDownloadSavedPathResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.mediaDownloadFileToDownloads, request);
    return userDownloadSavedPathResponseFromJson(raw);
  }

  async resolveDisplayUrl(request: Record<string, unknown>): Promise<string> {
    const resolved = await this.resolveMediaAccess(request);
    const url = pickDisplayUrlFromResolved(resolved);
    if (!url) {
      throw new FlareSdkException('generalError', 'empty media display url', 'media.resolve_display_url');
    }
    return url;
  }
}
