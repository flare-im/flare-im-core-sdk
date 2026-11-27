import Foundation

/// GENERATED. Do not edit by hand.
/// media.save_message_media request.
public struct SaveMessageMediaRequest: Codable, Sendable {
    /// wire: `messageId`. The message (client or server id) whose media is saved.
    public let messageId: String
    /// wire: `imageIndex`. The picture of an album to save, by position; omitted saves every picture.
    public let imageIndex: UInt32?

    public init(messageId: String = "", imageIndex: UInt32? = nil) {
        self.messageId = messageId
        self.imageIndex = imageIndex
    }
}
