import Foundation

/// GENERATED. Do not edit by hand.
/// Response fields for UserDownloadSavedPathResponse.
public struct UserDownloadSavedPathResponse: Codable, Sendable {
    /// wire: `directory`. 
    public let directory: String?
    /// wire: `fileName`. 
    public let fileName: String?
    /// wire: `savedVia`. 
    public let savedVia: String?
    /// wire: `verified`. 
    public let verified: Bool?
    /// wire: `path`. 
    public let path: String?

    public init(directory: String? = nil, fileName: String? = nil, savedVia: String? = nil, verified: Bool? = nil, path: String? = nil) {
        self.directory = directory
        self.fileName = fileName
        self.savedVia = savedVia
        self.verified = verified
        self.path = path
    }
}
