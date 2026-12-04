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

    public init(conversationId: String = "", source: MediaSource, payload: ImageContentPayload? = nil) {
        self.conversationId = conversationId
        self.source = source
        self.payload = payload
    }
}
