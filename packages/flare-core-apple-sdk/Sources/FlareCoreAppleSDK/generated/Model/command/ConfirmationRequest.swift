import Foundation

/// GENERATED. Do not edit by hand.
/// Wait for the active sender's queued message with a bounded timeout in milliseconds.
public struct ConfirmationRequest: Codable, Sendable {
    /// wire: `conversationId`. 
    public let conversationId: String
    /// wire: `senderId`. 
    public let senderId: String
    /// wire: `clientMsgId`. 
    public let clientMsgId: String
    /// wire: `timeoutMs`. 
    public let timeoutMs: UInt64

    public init(conversationId: String = "", senderId: String = "", clientMsgId: String = "", timeoutMs: UInt64 = 0) {
        self.conversationId = conversationId
        self.senderId = senderId
        self.clientMsgId = clientMsgId
        self.timeoutMs = timeoutMs
    }
}
