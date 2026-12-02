package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// An application-defined card action descriptor.
public class AppCardActionPayload {
    // wire: `id`. 
    public let id: String
    // wire: `label`. 
    public let label: String
    // wire: `actionType`. 
    public let actionType: String
    // wire: `target`. 
    public let target: String
    // wire: `attributes`. 
    public let attributes: String

    public init(id!: String, label!: String, actionType!: String, target!: String, attributes!: String) {
        this.id = id
        this.label = label
        this.actionType = actionType
        this.target = target
        this.attributes = attributes
    }
}
