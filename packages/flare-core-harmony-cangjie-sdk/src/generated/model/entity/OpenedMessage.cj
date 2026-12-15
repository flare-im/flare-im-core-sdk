package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Single-use result. Do not log, persist or cache the content.
public class OpenedMessage {
    // wire: `expired`. No content may be displayed.
    public let expired: Bool
    // wire: `text`. Optional. Text for the current viewer.
    public let text: ?String
    // wire: `imageBase64`. Optional. Inline JPEG or PNG bytes as standard base64.
    public let imageBase64: ?String
    // wire: `firstTriggeredAt`. Optional. First authorized open in Unix milliseconds.
    public let firstTriggeredAt: ?Int64
    // wire: `expireAt`. Optional. Display deadline in Unix milliseconds.
    public let expireAt: ?Int64
    // wire: `remainingMs`. Remaining display time at delivery in milliseconds.
    public let remainingMs: Int64

    public init(expired!: Bool, text!: ?String, imageBase64!: ?String, firstTriggeredAt!: ?Int64, expireAt!: ?Int64, remainingMs!: Int64) {
        this.expired = expired
        this.text = text
        this.imageBase64 = imageBase64
        this.firstTriggeredAt = firstTriggeredAt
        this.expireAt = expireAt
        this.remainingMs = remainingMs
    }
}
