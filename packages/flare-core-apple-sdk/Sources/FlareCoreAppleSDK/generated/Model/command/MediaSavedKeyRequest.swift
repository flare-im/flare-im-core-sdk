import Foundation

/// GENERATED. Do not edit by hand.
/// media.saved_key request.
public struct MediaSavedKeyRequest: Codable, Sendable {
    /// wire: `messageId`. The message (client or server id).
    public let messageId: String

    public init(messageId: String = "") {
        self.messageId = messageId
    }
}
