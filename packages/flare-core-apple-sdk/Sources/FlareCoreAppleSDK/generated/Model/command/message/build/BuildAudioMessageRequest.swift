import Foundation

/// GENERATED. Do not edit by hand.
/// Build an audio message.
public struct BuildAudioMessageRequest: Codable, Sendable {
    /// wire: `conversationId`. Target conversation id.
    public let conversationId: String
    /// wire: `source`. Where the audio or voice clip comes from; a local source is uploaded by message.send.
    public let source: MediaSource
    /// wire: `payload`. Optional audio payload.
    public let payload: AudioContentPayload?

    public init(conversationId: String = "", source: MediaSource, payload: AudioContentPayload? = nil) {
        self.conversationId = conversationId
        self.source = source
        self.payload = payload
    }
}
