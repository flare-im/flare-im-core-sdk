import Foundation

/// GENERATED. Do not edit by hand.
/// Server-assigned media identifier, original metadata and optional public access URLs.
public struct MediaUploadResponse: Codable, Sendable {
    /// wire: `fileId`. 
    public let fileId: String
    /// wire: `fileName`. 
    public let fileName: String
    /// wire: `mimeType`. 
    public let mimeType: String
    /// wire: `size`. 
    public let size: Int64
    /// wire: `url`. 
    public let url: String?
    /// wire: `cdnUrl`. 
    public let cdnUrl: String?

    public init(fileId: String = "", fileName: String = "", mimeType: String = "", size: Int64 = 0, url: String? = nil, cdnUrl: String? = nil) {
        self.fileId = fileId
        self.fileName = fileName
        self.mimeType = mimeType
        self.size = size
        self.url = url
        self.cdnUrl = cdnUrl
    }
}
