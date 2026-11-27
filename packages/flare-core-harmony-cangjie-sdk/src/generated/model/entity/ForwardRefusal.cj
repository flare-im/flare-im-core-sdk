package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Core refused the forward; nothing was sent.
public class ForwardRefusal {
    // wire: `scope`. some or all of the picked messages.
    public let scope: ForwardRefusalScope
    // wire: `messageIds`. The refused messages as Core names them (server id, else client id).
    public let messageIds: String

    public init(scope!: ForwardRefusalScope, messageIds!: String) {
        this.scope = scope
        this.messageIds = messageIds
    }
}
