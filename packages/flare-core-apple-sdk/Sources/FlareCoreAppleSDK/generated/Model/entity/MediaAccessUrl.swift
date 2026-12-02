import Foundation

/// GENERATED. Do not edit by hand.
/// Response fields for MediaAccessUrl.
public struct MediaAccessUrl: Codable, Sendable {
    /// wire: `url`. 
    public let url: String
    /// wire: `cdnUrl`. 
    public let cdnUrl: String?

    public init(url: String = "", cdnUrl: String? = nil) {
        self.url = url
        self.cdnUrl = cdnUrl
    }
}
