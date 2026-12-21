package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// A normalized HTTP(S) destination and its activation decision.
public class BodyLinkTarget {
    // wire: `url`. Normalized HTTP or HTTPS destination.
    public let url: String
    // wire: `host`. Normalized destination host for presentation.
    public let host: String
    // wire: `activation`. Core's decision on direct activation or confirmation.
    public let activation: BodyLinkActivation

    public init(url!: String, host!: String, activation!: BodyLinkActivation) {
        this.url = url
        this.host = host
        this.activation = activation
    }
}
