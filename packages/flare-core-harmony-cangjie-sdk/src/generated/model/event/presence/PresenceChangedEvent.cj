package flare_core_harmony_cangjie_sdk.model.event.presence

import flare_core_harmony_cangjie_sdk.model.entity.PresenceDisplay

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Presence notification payload.
public class PresenceChangedEvent {
    // wire: `conversationId`. Optional. Conversation id when presence is scoped to a conversation.
    public let conversationId: ?String
    // wire: `userId`. User id.
    public let userId: String
    // wire: `status`. Presence status.
    public let status: String
    // wire: `display`. Optional. Presence to show for the status, projected by the core with the presence.get rule: offline for offline or invisible, busy or away for that status, otherwise online.
    public let display: ?PresenceDisplay
    // wire: `extra`. Opaque presence details.
    public let extra: String

    public init(conversationId!: ?String, userId!: String, status!: String, display!: ?PresenceDisplay, extra!: String) {
        this.conversationId = conversationId
        this.userId = userId
        this.status = status
        this.display = display
        this.extra = extra
    }
}
