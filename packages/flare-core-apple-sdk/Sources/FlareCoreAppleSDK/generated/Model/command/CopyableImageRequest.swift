import Foundation

/// GENERATED. Do not edit by hand.
/// Selects one image from a locally visible message.
public struct CopyableImageRequest: Codable, Sendable {
    /// wire: `messageId`. Nonempty client or server ID, up to 128 UTF-8 bytes.
    public let messageId: String
    /// wire: `imageIndex`. Zero-based album index; defaults to the first image.
    public let imageIndex: UInt32?
    /// wire: `quoted`. Defaults to false. When true, selects the quoted snapshot of a quote.
    public let quoted: Bool?

    public init(messageId: String = "", imageIndex: UInt32? = nil, quoted: Bool? = nil) {
        self.messageId = messageId
        self.imageIndex = imageIndex
        self.quoted = quoted
    }
}
