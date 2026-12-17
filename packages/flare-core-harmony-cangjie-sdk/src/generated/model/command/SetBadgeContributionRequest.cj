package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// What business code adds to the app icon badge under an opaque key.
public class SetBadgeContributionRequest {
    // wire: `count`. Items the key adds to the badge; 0 removes the key.
    public let count: UInt32
    // wire: `key`. The caller's own key, 1 to 128 bytes; setting it again replaces its count.
    public let key: String

    public init(count!: UInt32, key!: String) {
        this.count = count
        this.key = key
    }
}
