package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Facts the platform reports about keeping the app reachable in the background. A field left out keeps its last reported value; each starts as `false`.
public class ReachFacts {
    // wire: `powerSaver`. Optional. The system power saver is on.
    public let powerSaver: ?Bool
    // wire: `residentRunning`. Optional. The resident background service is running now.
    public let residentRunning: ?Bool
    // wire: `residentSwitch`. Optional. The user's switch for the resident background service is on.
    public let residentSwitch: ?Bool

    public init(powerSaver!: ?Bool, residentRunning!: ?Bool, residentSwitch!: ?Bool) {
        this.powerSaver = powerSaver
        this.residentRunning = residentRunning
        this.residentSwitch = residentSwitch
    }
}
