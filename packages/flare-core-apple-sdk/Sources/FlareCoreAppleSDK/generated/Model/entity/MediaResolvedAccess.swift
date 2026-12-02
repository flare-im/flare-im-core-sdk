import Foundation

/// GENERATED. Do not edit by hand.
/// Local cache location or a short-lived remote access URL.
public struct MediaResolvedAccess: Codable, Sendable {
    /// wire: `source`. 
    public let source: String
    /// wire: `localPath`. 
    public let localPath: String?
    /// wire: `remote`. 
    public let remote: MediaAccessUrl?

    public init(source: String = "", localPath: String? = nil, remote: MediaAccessUrl? = nil) {
        self.source = source
        self.localPath = localPath
        self.remote = remote
    }
}
