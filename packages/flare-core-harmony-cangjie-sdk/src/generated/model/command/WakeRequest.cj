package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// A short span of CPU time the platform got in the background (an Android alarm).
public class WakeRequest {
    // wire: `budgetMs`. How long the platform holds the device awake, in milliseconds; the engine uses at most 30000 of it.
    public let budgetMs: UInt32

    public init(budgetMs!: UInt32) {
        this.budgetMs = budgetMs
    }
}
