import Foundation

/// GENERATED. Do not edit by hand.
/// media.saved_key answer.
public struct MediaSavedKeyResponse: Codable, Sendable {
    /// wire: `downloadKey`. The key the message's saved copy is found by; absent for an album, a voice message or a message without media.
    public let downloadKey: String?

    public init(downloadKey: String? = nil) {
        self.downloadKey = downloadKey
    }
}
