package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// What the platform should do to keep the app reachable in the background.
public class ReachPlan {
    // wire: `backgroundLink`. Keep the resident background service running (start it again if the system refused or killed it).
    public let backgroundLink: Bool
    // wire: `level`. Who alerts the user to a new message in the background.
    public let level: ReachLevel
    // wire: `periodicCatchUp`. Schedule the periodic background task that catches up.
    public let periodicCatchUp: Bool

    public init(backgroundLink!: Bool, level!: ReachLevel, periodicCatchUp!: Bool) {
        this.backgroundLink = backgroundLink
        this.level = level
        this.periodicCatchUp = periodicCatchUp
    }
}
