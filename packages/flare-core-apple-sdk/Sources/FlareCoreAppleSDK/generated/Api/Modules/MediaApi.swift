import Foundation

/// GENERATED. Do not edit by hand.
/// Media access URL and local cache operations.
public protocol MediaApiProtocol: AnyObject {
    func uploadFile(_ request: [String: AnySendable]) async throws -> MediaUploadResponse
    func uploadImage(_ request: [String: AnySendable]) async throws -> MediaUploadResponse
    func uploadVideo(_ request: [String: AnySendable]) async throws -> MediaUploadResponse
    func uploadBytes(_ request: [String: AnySendable]) async throws -> MediaUploadResponse
    func deleteFile(_ request: [String: AnySendable]) async throws -> DeleteMediaFileResponse
    func getMediaUrl(_ request: [String: AnySendable]) async throws -> MediaAccessUrl
    func resolveAttachment(_ request: [String: AnySendable]) async throws -> MediaAccessUrl
    func getTempDownloadUrl(_ request: [String: AnySendable]) async throws -> MediaAccessUrl
    func resolveMediaAccess(_ request: [String: AnySendable]) async throws -> MediaResolvedAccess
    func cacheRemoteMedia(_ request: [String: AnySendable]) async throws -> MediaCacheEntry
    func watchCache(_ request: WatchMediaCacheRequest) async throws -> MediaCacheWatchSnapshot
    func waitCacheCommit(_ request: WaitMediaCacheCommitRequest) async throws -> MediaCacheCommitWait
    func closeCacheWatch(_ request: CloseMediaCacheWatchRequest) async throws -> CloseMediaCacheWatchResponse
    func getMediaCacheStats() async throws -> MediaCacheStats
    func setMediaCacheMaxBytes(_ request: [String: AnySendable]) async throws -> Void
    func setMediaCacheRoot(_ request: [String: AnySendable]) async throws -> Void
    func clearMediaCache() async throws -> Void
    func getUserDownloadSubfolder() async throws -> UserDownloadSubfolderResponse
    func setUserDownloadSubfolder(_ request: [String: AnySendable]) async throws -> Void
    func getUserDownloadSavedPath(_ request: [String: AnySendable]) async throws -> UserDownloadSavedPathResponse
    func deleteUserDownloadRecord(_ request: [String: AnySendable]) async throws -> Void
    func getUserDownloadDirectory() async throws -> UserDownloadDirectory
    func setUserDownloadDirectory(_ request: [String: AnySendable]) async throws -> UserDownloadDirectory
    func downloadToUserDirectory(_ request: [String: AnySendable]) async throws -> UserFileDownloadResult
    func planAttachments(_ request: PlanAttachmentsRequest) async throws -> AttachmentPlan
    func copyableImage(_ request: CopyableImageRequest) async throws -> CopyableImageResponse
    func savePlan(_ request: SaveMessageMediaRequest) async throws -> MediaSavePlanResponse
    func saveMessageMedia(_ request: SaveMessageMediaRequest) async throws -> SaveMessageMediaResponse
    func savedKey(_ request: MediaSavedKeyRequest) async throws -> MediaSavedKeyResponse
    func uploadRecovery(_ request: MediaUploadRecoveryRequest) async throws -> MediaUploadRecovery
    func cancelUpload(_ request: MediaTransferRequest) async throws -> MediaTransferCancellation
    func cancelTransfer(_ request: MediaTransferRequest) async throws -> MediaTransferCancellation
    func cancelUserFileDownload(_ request: [String: AnySendable]) async throws -> Bool
    func downloadFileToDownloads(_ request: [String: AnySendable]) async throws -> UserDownloadSavedPathResponse
}
