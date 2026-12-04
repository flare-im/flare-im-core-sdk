import Foundation

/// GENERATED. Do not edit by hand.
/// Build a video message.
public struct BuildVideoMessageRequest: Codable, Sendable {
    /// wire: `conversationId`. Target conversation id.
    public let conversationId: String
    /// wire: `source`. Where the video comes from; a local source is uploaded by message.send.
    public let source: MediaSource
    /// wire: `payload`. Optional video payload.
    public let payload: VideoContentPayload?

    public init(conversationId: String = "", source: MediaSource, payload: VideoContentPayload? = nil) {
        self.conversationId = conversationId
        self.source = source
        self.payload = payload
    }
}
