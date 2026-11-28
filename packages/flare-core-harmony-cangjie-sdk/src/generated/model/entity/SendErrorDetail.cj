package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Structured rejection the server attached to a failed send ACK.
public class SendErrorDetail {
    // wire: `code`. Server error code.
    public let code: Int32
    // wire: `reason`. Machine-readable reason, e.g. a PreSend rejection code.
    public let reason: String
    // wire: `message`. Human-readable message.
    public let message: String
    // wire: `track`. Trace id for support; may be empty.
    public let track: String

    public init(code!: Int32, reason!: String, message!: String, track!: String) {
        this.code = code
        this.reason = reason
        this.message = message
        this.track = track
    }
}
