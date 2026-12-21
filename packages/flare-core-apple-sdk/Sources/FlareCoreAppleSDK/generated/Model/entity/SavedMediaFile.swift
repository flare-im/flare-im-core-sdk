import Foundation

/// GENERATED. Do not edit by hand.
/// Where one saved file landed.
public struct SavedMediaFile: Codable, Sendable {
    /// wire: `path`. The saved file (absolute path).
    public let path: String
    /// wire: `directory`. The folder it is in.
    public let directory: String
    /// wire: `fileName`. The name it was saved under (a number is added when the name was taken).
    public let fileName: String
    /// wire: `sizeBytes`. Size of the saved file.
    public let sizeBytes: UInt64
    /// wire: `fromCache`. Copied from the local media cache instead of downloaded.
    public let fromCache: Bool
    /// wire: `downloadKey`. The transfer key. Saves to the user's download location also record the saved path under this key.
    public let downloadKey: String

    public init(path: String = "", directory: String = "", fileName: String = "", sizeBytes: UInt64 = 0, fromCache: Bool = false, downloadKey: String = "") {
        self.path = path
        self.directory = directory
        self.fileName = fileName
        self.sizeBytes = sizeBytes
        self.fromCache = fromCache
        self.downloadKey = downloadKey
    }
}
