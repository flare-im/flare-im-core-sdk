import Foundation

/// GENERATED. Do not edit by hand.
/// media.save_message_media request.
public struct SaveMessageMediaRequest: Codable, Sendable {
    /// wire: `messageId`. The message (client or server id) whose media is saved.
    public let messageId: String
    /// wire: `imageIndex`. The picture of an album to save, by position; omitted saves every picture.
    public let imageIndex: UInt32?
    /// wire: `targetDirectory`. For saveMessageMedia only: an existing absolute writable native directory, fixed for this call. Omit to use the user's download location and record the saved path.
    public let targetDirectory: String?

    public init(messageId: String = "", imageIndex: UInt32? = nil, targetDirectory: String? = nil) {
        self.messageId = messageId
        self.imageIndex = imageIndex
        self.targetDirectory = targetDirectory
    }
}
