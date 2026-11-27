import Foundation

/// GENERATED. Do not edit by hand.
/// A custom domain event in a conversation (message.custom).
public struct MessageCustomEvent: Codable, Sendable {
    /// wire: `conversationId`. Conversation the event belongs to.
    public let conversationId: String
    /// wire: `namespace`. Business namespace of the event.
    public let namespace: String
    /// wire: `name`. Event name inside the namespace.
    public let name: String
    /// wire: `version`. Event version tag; absent when the sender gave none.
    public let version: String?
    /// wire: `payload`. Event payload bytes, base64 (standard alphabet, padded).
    public let payload: String
    /// wire: `attributes`. String attributes the sender attached.
    public let attributes: [String: String]

    public init(conversationId: String = "", namespace: String = "", name: String = "", version: String? = nil, payload: String = "", attributes: [String: String] = [:]) {
        self.conversationId = conversationId
        self.namespace = namespace
        self.name = name
        self.version = version
        self.payload = payload
        self.attributes = attributes
    }
}
