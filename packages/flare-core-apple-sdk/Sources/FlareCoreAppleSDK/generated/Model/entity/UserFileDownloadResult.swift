import Foundation

/// GENERATED. Do not edit by hand.
/// Response fields for UserFileDownloadResult.
public struct UserFileDownloadResult: Codable, Sendable {
    /// wire: `savedVia`. 
    public let savedVia: String?
    /// wire: `path`. 
    public let path: String
    /// wire: `directory`. 
    public let directory: String
    /// wire: `fileName`. 
    public let fileName: String
    /// wire: `sizeBytes`. 
    public let sizeBytes: UInt64
    /// wire: `fromCache`. 
    public let fromCache: Bool
    /// wire: `downloadKey`. 
    public let downloadKey: String

    public init(savedVia: String? = nil, path: String = "", directory: String = "", fileName: String = "", sizeBytes: UInt64 = 0, fromCache: Bool = false, downloadKey: String = "") {
        self.savedVia = savedVia
        self.path = path
        self.directory = directory
        self.fileName = fileName
        self.sizeBytes = sizeBytes
        self.fromCache = fromCache
        self.downloadKey = downloadKey
    }
}
