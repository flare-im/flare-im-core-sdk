package flare_core_harmony_cangjie_sdk.model.event.message

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// A custom domain event in a conversation (message.custom).
public class MessageCustomEvent {
    // wire: `conversationId`. Conversation the event belongs to.
    public let conversationId: String
    // wire: `namespace`. Business namespace of the event.
    public let namespace: String
    // wire: `name`. Event name inside the namespace.
    public let name: String
    // wire: `version`. Optional. Event version tag; absent when the sender gave none.
    public let version: ?String
    // wire: `payload`. Event payload bytes, base64 (standard alphabet, padded).
    public let payload: String
    // wire: `attributes`. String attributes the sender attached.
    public let attributes: String

    public init(conversationId!: String, namespace!: String, name!: String, version!: ?String, payload!: String, attributes!: String) {
        this.conversationId = conversationId
        this.namespace = namespace
        this.name = name
        this.version = version
        this.payload = payload
        this.attributes = attributes
    }
}
