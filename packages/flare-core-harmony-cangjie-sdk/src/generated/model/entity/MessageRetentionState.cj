package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Viewer-specific retention projection. All timestamps are Unix milliseconds.
public class MessageRetentionState {
    // wire: `lifecycle`. Retention lifecycle.
    public let lifecycle: MessageRetentionLifecycle
    // wire: `contentVisibility`. Visibility of the stored content.
    public let contentVisibility: ContentVisibility
    // wire: `firstTriggeredAt`. Optional. Time of the first authorized open.
    public let firstTriggeredAt: ?Int64
    // wire: `expireAt`. Optional. Server deadline.
    public let expireAt: ?Int64
    // wire: `expiredAt`. Optional. Time of expiry.
    public let expiredAt: ?Int64
    // wire: `purgedAt`. Optional. Time of deletion.
    public let purgedAt: ?Int64

    public init(lifecycle!: MessageRetentionLifecycle, contentVisibility!: ContentVisibility, firstTriggeredAt!: ?Int64, expireAt!: ?Int64, expiredAt!: ?Int64, purgedAt!: ?Int64) {
        this.lifecycle = lifecycle
        this.contentVisibility = contentVisibility
        this.firstTriggeredAt = firstTriggeredAt
        this.expireAt = expireAt
        this.expiredAt = expiredAt
        this.purgedAt = purgedAt
    }
}
