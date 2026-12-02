import Foundation

/// GENERATED. Do not edit by hand.
/// File cached on this device. Paths and updates are local to the active account.
public struct MediaCacheEntry: Codable, Sendable {
    /// wire: `fileId`. 
    public let fileId: String
    /// wire: `localPath`. 
    public let localPath: String
    /// wire: `mimeType`. 
    public let mimeType: String
    /// wire: `sizeBytes`. 
    public let sizeBytes: Int64
    /// wire: `updatedAtMs`. 
    public let updatedAtMs: Int64

    public init(fileId: String = "", localPath: String = "", mimeType: String = "", sizeBytes: Int64 = 0, updatedAtMs: Int64 = 0) {
        self.fileId = fileId
        self.localPath = localPath
        self.mimeType = mimeType
        self.sizeBytes = sizeBytes
        self.updatedAtMs = updatedAtMs
    }
}
