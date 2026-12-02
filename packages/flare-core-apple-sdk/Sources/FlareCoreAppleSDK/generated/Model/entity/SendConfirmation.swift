import Foundation

/// GENERATED. Do not edit by hand.
/// Persisted carries the server ID and conversation sequence; failed carries the terminal reason. JavaScript adapters reject a sequence outside the safe integer range.
public struct SendConfirmation: Codable, Sendable {
    /// wire: `state`. 
    public let state: SendConfirmationState
    /// wire: `serverId`. 
    public let serverId: String?
    /// wire: `conversationSeq`. 
    public let conversationSeq: UInt64?
    /// wire: `reason`. 
    public let reason: String?

    public init(state: SendConfirmationState, serverId: String? = nil, conversationSeq: UInt64? = nil, reason: String? = nil) {
        self.state = state
        self.serverId = serverId
        self.conversationSeq = conversationSeq
        self.reason = reason
    }
}
