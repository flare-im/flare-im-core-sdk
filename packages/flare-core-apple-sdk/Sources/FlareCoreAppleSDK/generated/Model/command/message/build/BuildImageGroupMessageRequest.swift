import Foundation

/// GENERATED. Do not edit by hand.
/// Build an image group message.
public struct BuildImageGroupMessageRequest: Codable, Sendable {
    /// wire: `conversationId`. Target conversation id.
    public let conversationId: String
    /// wire: `payload`. Image group payload.
    public let payload: ImageGroupContentPayload
    /// wire: `sendOriginal`. Keep the picked bytes for every local picture in this album. Defaults to false. On send, supported pictures get dimensions and a blurhash. Animations and undecodable files always keep their original bytes.
    public let sendOriginal: Bool?

    public init(conversationId: String = "", payload: ImageGroupContentPayload, sendOriginal: Bool? = nil) {
        self.conversationId = conversationId
        self.payload = payload
        self.sendOriginal = sendOriginal
    }
}
