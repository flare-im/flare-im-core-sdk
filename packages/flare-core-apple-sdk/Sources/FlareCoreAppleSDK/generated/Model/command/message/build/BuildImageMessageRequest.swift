import Foundation

/// GENERATED. Do not edit by hand.
/// Build an image message.
public struct BuildImageMessageRequest: Codable, Sendable {
    /// wire: `conversationId`. Target conversation id.
    public let conversationId: String
    /// wire: `source`. Where the image comes from; a local source is uploaded by message.send.
    public let source: MediaSource
    /// wire: `payload`. Optional rich image payload for UI preview.
    public let payload: ImageContentPayload?
    /// wire: `sendOriginal`. Send the picture as it was picked (「原图」). Without it message.send uploads a JPEG thumbnail (long edge 800) and the picture compressed to a long edge of at most 2560, and fills width, height and blurhash.
    public let sendOriginal: Bool?

    public init(conversationId: String = "", source: MediaSource, payload: ImageContentPayload? = nil, sendOriginal: Bool? = nil) {
        self.conversationId = conversationId
        self.source = source
        self.payload = payload
        self.sendOriginal = sendOriginal
    }
}
