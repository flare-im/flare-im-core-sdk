package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// message.forward request.
public class ForwardMessagesRequest {
    // wire: `targetIds`. Conversations to forward to, in order.
    public let targetIds: String
    // wire: `sourceMessageIds`. The picked messages (client or server ids), in the order they go out.
    public let sourceMessageIds: String
    // wire: `merge`. Optional. One merged record per target; false (default) forwards one record per message.
    public let merge: ?Bool
    // wire: `forwardTitle`. Optional. Title of a merged record; empty lets the kit name it.
    public let forwardTitle: ?String
    // wire: `deliveredKeys`. Optional. deliveredKeys of the previous answer for the same pick: those records are not sent again.
    public let deliveredKeys: ?String

    public init(targetIds!: String, sourceMessageIds!: String, merge!: ?Bool, forwardTitle!: ?String, deliveredKeys!: ?String) {
        this.targetIds = targetIds
        this.sourceMessageIds = sourceMessageIds
        this.merge = merge
        this.forwardTitle = forwardTitle
        this.deliveredKeys = deliveredKeys
    }
}
