package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Release the watch on the same SDK handle and account session. Returns true on removal, false for an unknown or already closed ID.
public class CloseMediaCacheWatchRequest {
    // wire: `subscriptionId`. Watch subscription identifier to release.
    public let subscriptionId: String

    public init(subscriptionId!: String) {
        this.subscriptionId = subscriptionId
    }
}
