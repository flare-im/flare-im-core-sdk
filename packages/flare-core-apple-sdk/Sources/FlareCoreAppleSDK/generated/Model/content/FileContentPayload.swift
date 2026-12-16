import Foundation

/// GENERATED. Do not edit by hand.
/// File message payload.
public struct FileContentPayload: Codable, Sendable {
    /// wire: `fileId`. Uploaded file id.
    public let fileId: String?
    /// wire: `name`. Display name.
    public let name: String?
    /// wire: `url`. Download URL.
    public let url: String?
    /// wire: `mimeType`. MIME type.
    public let mimeType: String?
    /// wire: `size`. Byte size.
    public let size: UInt64?
    /// wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input.
    public let localPath: String?

    public init(fileId: String? = nil, name: String? = nil, url: String? = nil, mimeType: String? = nil, size: UInt64? = nil, localPath: String? = nil) {
        self.fileId = fileId
        self.name = name
        self.url = url
        self.mimeType = mimeType
        self.size = size
        self.localPath = localPath
    }
}
