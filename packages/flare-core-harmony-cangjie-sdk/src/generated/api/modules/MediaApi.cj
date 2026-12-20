package flare_core_harmony_cangjie_sdk.api.modules

import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
// Media access URL and local cache operations.
public interface MediaApi {
    func uploadFile(requestJson: String): MediaUploadResponse
    func uploadImage(requestJson: String): MediaUploadResponse
    func uploadVideo(requestJson: String): MediaUploadResponse
    func uploadBytes(requestJson: String): MediaUploadResponse
    func deleteFile(requestJson: String): DeleteMediaFileResponse
    func getMediaUrl(requestJson: String): MediaAccessUrl
    func resolveAttachment(requestJson: String): MediaAccessUrl
    func getTempDownloadUrl(requestJson: String): MediaAccessUrl
    func resolveMediaAccess(requestJson: String): MediaResolvedAccess
    func cacheRemoteMedia(requestJson: String): MediaCacheEntry
    func watchCache(request: WatchMediaCacheRequest): MediaCacheWatchSnapshot
    func waitCacheCommit(request: WaitMediaCacheCommitRequest): MediaCacheCommitWait
    func closeCacheWatch(request: CloseMediaCacheWatchRequest): CloseMediaCacheWatchResponse
    func getMediaCacheStats(): MediaCacheStats
    func setMediaCacheMaxBytes(requestJson: String): Unit
    func setMediaCacheRoot(requestJson: String): Unit
    func clearMediaCache(): Unit
    func getUserDownloadSubfolder(): UserDownloadSubfolderResponse
    func setUserDownloadSubfolder(requestJson: String): Unit
    func getUserDownloadSavedPath(requestJson: String): UserDownloadSavedPathResponse
    func deleteUserDownloadRecord(requestJson: String): Unit
    func getUserDownloadDirectory(): UserDownloadDirectory
    func setUserDownloadDirectory(requestJson: String): UserDownloadDirectory
    func downloadToUserDirectory(requestJson: String): UserFileDownloadResult
    func planAttachments(request: PlanAttachmentsRequest): AttachmentPlan
    func copyableImage(request: CopyableImageRequest): CopyableImageResponse
    func savePlan(request: SaveMessageMediaRequest): MediaSavePlanResponse
    func saveMessageMedia(request: SaveMessageMediaRequest): SaveMessageMediaResponse
    func savedKey(request: MediaSavedKeyRequest): MediaSavedKeyResponse
    func uploadRecovery(request: MediaUploadRecoveryRequest): MediaUploadRecovery
    func cancelUpload(request: MediaTransferRequest): MediaTransferCancellation
    func cancelTransfer(request: MediaTransferRequest): MediaTransferCancellation
    func cancelUserFileDownload(requestJson: String): BooleanResponse
    func downloadFileToDownloads(requestJson: String): UserDownloadSavedPathResponse
}
