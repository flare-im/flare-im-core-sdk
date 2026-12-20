import Foundation

/// GENERATED. Do not edit by hand.
public final class DefaultMediaApi: MediaApiProtocol {
    private let bridge: any NativeBridgeProtocol

    public init(bridge: any NativeBridgeProtocol) {
        self.bridge = bridge
    }

    public func uploadFile(_ request: [String: AnySendable]) async throws -> MediaUploadResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaUploadFile, request: unwrapRequest(AnySendable(request)))
        return try mediaUploadResponseFromJson(raw)
    }

    public func uploadImage(_ request: [String: AnySendable]) async throws -> MediaUploadResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaUploadImage, request: unwrapRequest(AnySendable(request)))
        return try mediaUploadResponseFromJson(raw)
    }

    public func uploadVideo(_ request: [String: AnySendable]) async throws -> MediaUploadResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaUploadVideo, request: unwrapRequest(AnySendable(request)))
        return try mediaUploadResponseFromJson(raw)
    }

    public func uploadBytes(_ request: [String: AnySendable]) async throws -> MediaUploadResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaUploadBytes, request: unwrapRequest(AnySendable(request)))
        return try mediaUploadResponseFromJson(raw)
    }

    public func deleteFile(_ request: [String: AnySendable]) async throws -> DeleteMediaFileResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaDeleteFile, request: unwrapRequest(AnySendable(request)))
        return try deleteMediaFileResponseFromJson(raw)
    }

    public func getMediaUrl(_ request: [String: AnySendable]) async throws -> MediaAccessUrl {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaGetUrl, request: unwrapRequest(AnySendable(request)))
        return try mediaAccessUrlFromJson(raw)
    }

    public func resolveAttachment(_ request: [String: AnySendable]) async throws -> MediaAccessUrl {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaResolveAttachment, request: unwrapRequest(AnySendable(request)))
        return try mediaAccessUrlFromJson(raw)
    }

    public func getTempDownloadUrl(_ request: [String: AnySendable]) async throws -> MediaAccessUrl {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaTempDownloadUrl, request: unwrapRequest(AnySendable(request)))
        return try mediaAccessUrlFromJson(raw)
    }

    public func resolveMediaAccess(_ request: [String: AnySendable]) async throws -> MediaResolvedAccess {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaResolveAccess, request: unwrapRequest(AnySendable(request)))
        return try mediaResolvedAccessFromJson(raw)
    }

    public func cacheRemoteMedia(_ request: [String: AnySendable]) async throws -> MediaCacheEntry {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaCacheRemote, request: unwrapRequest(AnySendable(request)))
        return try mediaCacheEntryFromJson(raw)
    }

    public func watchCache(_ request: WatchMediaCacheRequest) async throws -> MediaCacheWatchSnapshot {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaWatchCache, request: watchMediaCacheRequestToMap(request))
        return try mediaCacheWatchSnapshotFromJson(raw)
    }

    public func waitCacheCommit(_ request: WaitMediaCacheCommitRequest) async throws -> MediaCacheCommitWait {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaWaitCacheCommit, request: waitMediaCacheCommitRequestToMap(request))
        return try mediaCacheCommitWaitFromJson(raw)
    }

    public func closeCacheWatch(_ request: CloseMediaCacheWatchRequest) async throws -> CloseMediaCacheWatchResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaCloseCacheWatch, request: closeMediaCacheWatchRequestToMap(request))
        return try closeMediaCacheWatchResponseFromJson(raw)
    }

    public func getMediaCacheStats() async throws -> MediaCacheStats {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaCacheStats, request: nil)
        return try mediaCacheStatsFromJson(raw)
    }

    public func setMediaCacheMaxBytes(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.mediaSetCacheMaxBytes, request: AnySendable(request))
    }

    public func setMediaCacheRoot(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.mediaSetCacheRoot, request: AnySendable(request))
    }

    public func clearMediaCache() async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.mediaClearCache, request: nil)
    }

    public func getUserDownloadSubfolder() async throws -> UserDownloadSubfolderResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaUserDownloadGetSubfolder, request: nil)
        return try userDownloadSubfolderResponseFromJson(raw)
    }

    public func setUserDownloadSubfolder(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.mediaUserDownloadSetSubfolder, request: AnySendable(request))
    }

    public func getUserDownloadSavedPath(_ request: [String: AnySendable]) async throws -> UserDownloadSavedPathResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaUserDownloadGetSavedPath, request: unwrapRequest(AnySendable(request)))
        return try userDownloadSavedPathResponseFromJson(raw)
    }

    public func deleteUserDownloadRecord(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.mediaUserDownloadDeleteRecord, request: AnySendable(request))
    }

    public func getUserDownloadDirectory() async throws -> UserDownloadDirectory {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaUserDownloadGetDirectory, request: nil)
        return try userDownloadDirectoryFromJson(raw)
    }

    public func setUserDownloadDirectory(_ request: [String: AnySendable]) async throws -> UserDownloadDirectory {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaUserDownloadSetDirectory, request: unwrapRequest(AnySendable(request)))
        return try userDownloadDirectoryFromJson(raw)
    }

    public func downloadToUserDirectory(_ request: [String: AnySendable]) async throws -> UserFileDownloadResult {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaDownloadToUserDirectory, request: unwrapRequest(AnySendable(request)))
        return try userFileDownloadResultFromJson(raw)
    }

    public func planAttachments(_ request: PlanAttachmentsRequest) async throws -> AttachmentPlan {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.flareMediaPlanAttachments, request: planAttachmentsRequestToMap(request))
        return try attachmentPlanFromJson(raw)
    }

    public func copyableImage(_ request: CopyableImageRequest) async throws -> CopyableImageResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.flareMediaCopyableImage, request: copyableImageRequestToMap(request))
        return try copyableImageResponseFromJson(raw)
    }

    public func savePlan(_ request: SaveMessageMediaRequest) async throws -> MediaSavePlanResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaSavePlan, request: saveMessageMediaRequestToMap(request))
        return try mediaSavePlanResponseFromJson(raw)
    }

    public func saveMessageMedia(_ request: SaveMessageMediaRequest) async throws -> SaveMessageMediaResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaSaveMessageMedia, request: saveMessageMediaRequestToMap(request))
        return try saveMessageMediaResponseFromJson(raw)
    }

    public func savedKey(_ request: MediaSavedKeyRequest) async throws -> MediaSavedKeyResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaSavedKey, request: mediaSavedKeyRequestToMap(request))
        return try mediaSavedKeyResponseFromJson(raw)
    }

    public func uploadRecovery(_ request: MediaUploadRecoveryRequest) async throws -> MediaUploadRecovery {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaUploadRecovery, request: mediaUploadRecoveryRequestToMap(request))
        return try mediaUploadRecoveryFromJson(raw)
    }

    public func cancelUpload(_ request: MediaTransferRequest) async throws -> MediaTransferCancellation {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaCancelUpload, request: mediaTransferRequestToMap(request))
        return try mediaTransferCancellationFromJson(raw)
    }

    public func cancelTransfer(_ request: MediaTransferRequest) async throws -> MediaTransferCancellation {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaCancelTransfer, request: mediaTransferRequestToMap(request))
        return try mediaTransferCancellationFromJson(raw)
    }

    public func cancelUserFileDownload(_ request: [String: AnySendable]) async throws -> Bool {
        return try await invokeBool(bridge, descriptor: NativeCallMap.mediaCancelUserFileDownload, request: AnySendable(request))
    }

    public func downloadFileToDownloads(_ request: [String: AnySendable]) async throws -> UserDownloadSavedPathResponse {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.mediaDownloadFileToDownloads, request: unwrapRequest(AnySendable(request)))
        return try userDownloadSavedPathResponseFromJson(raw)
    }
}
