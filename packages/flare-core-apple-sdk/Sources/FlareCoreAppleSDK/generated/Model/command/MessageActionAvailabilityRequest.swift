import Foundation

/// GENERATED. Do not edit by hand.
/// message.action_availability request: the message plus the UI state Core cannot see.
public struct MessageActionAvailabilityRequest: Codable, Sendable {
    /// wire: `messageId`. Client or server message id.
    public let messageId: String
    /// wire: `multiSelectMode`. The timeline is in multi-select mode.
    public let multiSelectMode: Bool
    /// wire: `isPending`. The message is still waiting to be sent.
    public let isPending: Bool
    /// wire: `isFailed`. The send failed.
    public let isFailed: Bool
    /// wire: `isPinned`. The message is pinned in its conversation.
    public let isPinned: Bool
    /// wire: `isConnected`. The client is connected right now.
    public let isConnected: Bool

    public init(messageId: String = "", multiSelectMode: Bool = false, isPending: Bool = false, isFailed: Bool = false, isPinned: Bool = false, isConnected: Bool = false) {
        self.messageId = messageId
        self.multiSelectMode = multiSelectMode
        self.isPending = isPending
        self.isFailed = isFailed
        self.isPinned = isPinned
        self.isConnected = isConnected
    }
}
