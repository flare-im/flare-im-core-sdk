package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// The actions a message offers right now; all false for an unknown message.
public class MessageActionAvailability {
    // wire: `canReply`. Whether reply is offered.
    public let canReply: Bool
    // wire: `canForward`. Whether forward is offered.
    public let canForward: Bool
    // wire: `canCopy`. Whether copy is offered.
    public let canCopy: Bool
    // wire: `canEdit`. Whether edit is offered.
    public let canEdit: Bool
    // wire: `canDelete`. Whether delete is offered.
    public let canDelete: Bool
    // wire: `canRecall`. Whether recall is offered.
    public let canRecall: Bool
    // wire: `canPin`. Whether pin is offered.
    public let canPin: Bool
    // wire: `canUnpin`. Whether unpin is offered.
    public let canUnpin: Bool
    // wire: `canReact`. Whether react is offered.
    public let canReact: Bool
    // wire: `canMultiSelect`. Whether multiSelect is offered.
    public let canMultiSelect: Bool
    // wire: `canSave`. Whether save is offered.
    public let canSave: Bool
    // wire: `canResend`. Whether resend is offered.
    public let canResend: Bool

    public init(canReply!: Bool, canForward!: Bool, canCopy!: Bool, canEdit!: Bool, canDelete!: Bool, canRecall!: Bool, canPin!: Bool, canUnpin!: Bool, canReact!: Bool, canMultiSelect!: Bool, canSave!: Bool, canResend!: Bool) {
        this.canReply = canReply
        this.canForward = canForward
        this.canCopy = canCopy
        this.canEdit = canEdit
        this.canDelete = canDelete
        this.canRecall = canRecall
        this.canPin = canPin
        this.canUnpin = canUnpin
        this.canReact = canReact
        this.canMultiSelect = canMultiSelect
        this.canSave = canSave
        this.canResend = canResend
    }
}
