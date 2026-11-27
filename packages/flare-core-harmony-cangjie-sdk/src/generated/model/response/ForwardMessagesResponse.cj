package flare_core_harmony_cangjie_sdk.model.response

import flare_core_harmony_cangjie_sdk.model.entity.ForwardRefusal

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// message.forward answer.
public class ForwardMessagesResponse {
    // wire: `failedTargetIds`. Targets that did not get every record, in request order.
    public let failedTargetIds: String
    // wire: `deliveredKeys`. Every record of this pick sent so far; pass back to retry.
    public let deliveredKeys: String
    // wire: `refusal`. Optional. Set when Core refused some or all sources.
    public let refusal: ?ForwardRefusal

    public init(failedTargetIds!: String, deliveredKeys!: String, refusal!: ?ForwardRefusal) {
        this.failedTargetIds = failedTargetIds
        this.deliveredKeys = deliveredKeys
        this.refusal = refusal
    }
}
