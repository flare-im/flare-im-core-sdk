import Foundation

/// GENERATED. Do not edit by hand.
/// Presence notification payload.
public struct PresenceChangedEvent: Codable, Sendable {
    /// wire: `conversationId`. Conversation id when presence is scoped to a conversation.
    public let conversationId: String?
    /// wire: `userId`. User id.
    public let userId: String
    /// wire: `status`. Presence status.
    public let status: String
    /// wire: `display`. Presence to show for the status, projected by the core with the presence.get rule: offline for offline or invisible, busy or away for that status, otherwise online.
    public let display: PresenceDisplay?
    /// wire: `extra`. Opaque presence details.
    public let extra: [String: String]

    public init(conversationId: String? = nil, userId: String = "", status: String = "", display: PresenceDisplay? = nil, extra: [String: String] = [:]) {
        self.conversationId = conversationId
        self.userId = userId
        self.status = status
        self.display = display
        self.extra = extra
    }
}
