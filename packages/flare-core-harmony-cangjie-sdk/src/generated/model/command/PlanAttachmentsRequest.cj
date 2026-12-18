package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Attachment planning input.
public class PlanAttachmentsRequest {
    // wire: `candidates`. Empty returns empty groups. Positions from the tenth onwards are rejected.
    public let candidates: String

    public init(candidates!: String) {
        this.candidates = candidates
    }
}
