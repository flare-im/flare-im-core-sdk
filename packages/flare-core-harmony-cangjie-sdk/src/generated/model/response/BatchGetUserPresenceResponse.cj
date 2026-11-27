package flare_core_harmony_cangjie_sdk.model.response

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Presence of the requested users, one entry per distinct requested id, in request order.
public class BatchGetUserPresenceResponse {
    // wire: `presences`. One entry per requested user.
    public let presences: String

    public init(presences!: String) {
        this.presences = presences
    }
}
