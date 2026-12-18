package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Validation and grouping for one preview.
public class AttachmentPlan {
    // wire: `album`. Zero-based image positions in input order.
    public let album: String
    // wire: `messages`. Standalone items in input order.
    public let messages: String
    // wire: `rejected`. Rejections in input order.
    public let rejected: String

    public init(album!: String, messages!: String, rejected!: String) {
        this.album = album
        this.messages = messages
        this.rejected = rejected
    }
}
