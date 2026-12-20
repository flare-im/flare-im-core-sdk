package flare_core_harmony_cangjie_sdk.adapter

import flare_core_harmony_cangjie_sdk.contract.*
import flare_core_harmony_cangjie_sdk.api.modules.*
import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
public class DefaultMediaApi <: MediaApi {
    private let bridge: NativeBridge

    public init(bridge: NativeBridge) {
        this.bridge = bridge
    }

    public func uploadFile(requestJson: String): MediaUploadResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaUploadFile, requestJson: wireEncodeRequest(requestJson))
        return mediaUploadResponseFromJson(raw)
    }

    public func uploadImage(requestJson: String): MediaUploadResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaUploadImage, requestJson: wireEncodeRequest(requestJson))
        return mediaUploadResponseFromJson(raw)
    }

    public func uploadVideo(requestJson: String): MediaUploadResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaUploadVideo, requestJson: wireEncodeRequest(requestJson))
        return mediaUploadResponseFromJson(raw)
    }

    public func uploadBytes(requestJson: String): MediaUploadResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaUploadBytes, requestJson: wireEncodeRequest(requestJson))
        return mediaUploadResponseFromJson(raw)
    }

    public func deleteFile(requestJson: String): DeleteMediaFileResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaDeleteFile, requestJson: wireEncodeRequest(requestJson))
        return deleteMediaFileResponseFromJson(raw)
    }

    public func getMediaUrl(requestJson: String): MediaAccessUrl {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaGetUrl, requestJson: wireEncodeRequest(requestJson))
        return mediaAccessUrlFromJson(raw)
    }

    public func resolveAttachment(requestJson: String): MediaAccessUrl {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaResolveAttachment, requestJson: wireEncodeRequest(requestJson))
        return mediaAccessUrlFromJson(raw)
    }

    public func getTempDownloadUrl(requestJson: String): MediaAccessUrl {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaTempDownloadUrl, requestJson: wireEncodeRequest(requestJson))
        return mediaAccessUrlFromJson(raw)
    }

    public func resolveMediaAccess(requestJson: String): MediaResolvedAccess {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaResolveAccess, requestJson: wireEncodeRequest(requestJson))
        return mediaResolvedAccessFromJson(raw)
    }

    public func cacheRemoteMedia(requestJson: String): MediaCacheEntry {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaCacheRemote, requestJson: wireEncodeRequest(requestJson))
        return mediaCacheEntryFromJson(raw)
    }

    public func watchCache(request: WatchMediaCacheRequest): MediaCacheWatchSnapshot {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaWatchCache, requestJson: wireEncodeRequest(watchMediaCacheRequestToJson(request)))
        return mediaCacheWatchSnapshotFromJson(raw)
    }

    public func waitCacheCommit(request: WaitMediaCacheCommitRequest): MediaCacheCommitWait {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaWaitCacheCommit, requestJson: wireEncodeRequest(waitMediaCacheCommitRequestToJson(request)))
        return mediaCacheCommitWaitFromJson(raw)
    }

    public func closeCacheWatch(request: CloseMediaCacheWatchRequest): CloseMediaCacheWatchResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaCloseCacheWatch, requestJson: wireEncodeRequest(closeMediaCacheWatchRequestToJson(request)))
        return closeMediaCacheWatchResponseFromJson(raw)
    }

    public func getMediaCacheStats(): MediaCacheStats {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaCacheStats, requestJson: wireEncodeRequest("{}"))
        return mediaCacheStatsFromJson(raw)
    }

    public func setMediaCacheMaxBytes(requestJson: String): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.mediaSetCacheMaxBytes, requestJson: wireEncodeRequest(requestJson))
    }

    public func setMediaCacheRoot(requestJson: String): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.mediaSetCacheRoot, requestJson: wireEncodeRequest(requestJson))
    }

    public func clearMediaCache(): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.mediaClearCache, requestJson: wireEncodeRequest("{}"))
    }

    public func getUserDownloadSubfolder(): UserDownloadSubfolderResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaUserDownloadGetSubfolder, requestJson: wireEncodeRequest("{}"))
        return userDownloadSubfolderResponseFromJson(raw)
    }

    public func setUserDownloadSubfolder(requestJson: String): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.mediaUserDownloadSetSubfolder, requestJson: wireEncodeRequest(requestJson))
    }

    public func getUserDownloadSavedPath(requestJson: String): UserDownloadSavedPathResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaUserDownloadGetSavedPath, requestJson: wireEncodeRequest(requestJson))
        return userDownloadSavedPathResponseFromJson(raw)
    }

    public func deleteUserDownloadRecord(requestJson: String): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.mediaUserDownloadDeleteRecord, requestJson: wireEncodeRequest(requestJson))
    }

    public func getUserDownloadDirectory(): UserDownloadDirectory {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaUserDownloadGetDirectory, requestJson: wireEncodeRequest("{}"))
        return userDownloadDirectoryFromJson(raw)
    }

    public func setUserDownloadDirectory(requestJson: String): UserDownloadDirectory {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaUserDownloadSetDirectory, requestJson: wireEncodeRequest(requestJson))
        return userDownloadDirectoryFromJson(raw)
    }

    public func downloadToUserDirectory(requestJson: String): UserFileDownloadResult {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaDownloadToUserDirectory, requestJson: wireEncodeRequest(requestJson))
        return userFileDownloadResultFromJson(raw)
    }

    public func planAttachments(request: PlanAttachmentsRequest): AttachmentPlan {
        let raw = bridge.invoke(descriptor: NativeCallMap.flareMediaPlanAttachments, requestJson: wireEncodeRequest(planAttachmentsRequestToJson(request)))
        return attachmentPlanFromJson(raw)
    }

    public func copyableImage(request: CopyableImageRequest): CopyableImageResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.flareMediaCopyableImage, requestJson: wireEncodeRequest(copyableImageRequestToJson(request)))
        return copyableImageResponseFromJson(raw)
    }

    public func savePlan(request: SaveMessageMediaRequest): MediaSavePlanResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaSavePlan, requestJson: wireEncodeRequest(saveMessageMediaRequestToJson(request)))
        return mediaSavePlanResponseFromJson(raw)
    }

    public func saveMessageMedia(request: SaveMessageMediaRequest): SaveMessageMediaResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaSaveMessageMedia, requestJson: wireEncodeRequest(saveMessageMediaRequestToJson(request)))
        return saveMessageMediaResponseFromJson(raw)
    }

    public func savedKey(request: MediaSavedKeyRequest): MediaSavedKeyResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaSavedKey, requestJson: wireEncodeRequest(mediaSavedKeyRequestToJson(request)))
        return mediaSavedKeyResponseFromJson(raw)
    }

    public func uploadRecovery(request: MediaUploadRecoveryRequest): MediaUploadRecovery {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaUploadRecovery, requestJson: wireEncodeRequest(mediaUploadRecoveryRequestToJson(request)))
        return mediaUploadRecoveryFromJson(raw)
    }

    public func cancelUpload(request: MediaTransferRequest): MediaTransferCancellation {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaCancelUpload, requestJson: wireEncodeRequest(mediaTransferRequestToJson(request)))
        return mediaTransferCancellationFromJson(raw)
    }

    public func cancelTransfer(request: MediaTransferRequest): MediaTransferCancellation {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaCancelTransfer, requestJson: wireEncodeRequest(mediaTransferRequestToJson(request)))
        return mediaTransferCancellationFromJson(raw)
    }

    public func cancelUserFileDownload(requestJson: String): BooleanResponse {
        return booleanResponseFromWire(bridge.invoke(descriptor: NativeCallMap.mediaCancelUserFileDownload, requestJson: wireEncodeRequest(requestJson)))
    }

    public func downloadFileToDownloads(requestJson: String): UserDownloadSavedPathResponse {
        let raw = bridge.invoke(descriptor: NativeCallMap.mediaDownloadFileToDownloads, requestJson: wireEncodeRequest(requestJson))
        return userDownloadSavedPathResponseFromJson(raw)
    }
}
