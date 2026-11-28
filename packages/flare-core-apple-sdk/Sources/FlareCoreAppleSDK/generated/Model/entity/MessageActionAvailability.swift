import Foundation

/// GENERATED. Do not edit by hand.
/// The actions a message offers right now; all false for an unknown message.
public struct MessageActionAvailability: Codable, Sendable {
    /// wire: `canReply`. Whether reply is offered.
    public let canReply: Bool
    /// wire: `canForward`. Whether forward is offered.
    public let canForward: Bool
    /// wire: `canCopy`. Whether copy is offered.
    public let canCopy: Bool
    /// wire: `canEdit`. Whether edit is offered.
    public let canEdit: Bool
    /// wire: `canDelete`. Whether delete is offered.
    public let canDelete: Bool
    /// wire: `canRecall`. Whether recall is offered.
    public let canRecall: Bool
    /// wire: `canPin`. Whether pin is offered.
    public let canPin: Bool
    /// wire: `canUnpin`. Whether unpin is offered.
    public let canUnpin: Bool
    /// wire: `canReact`. Whether react is offered.
    public let canReact: Bool
    /// wire: `canMultiSelect`. Whether multiSelect is offered.
    public let canMultiSelect: Bool
    /// wire: `canSave`. Whether save is offered.
    public let canSave: Bool
    /// wire: `canResend`. Whether resend is offered.
    public let canResend: Bool

    public init(canReply: Bool = false, canForward: Bool = false, canCopy: Bool = false, canEdit: Bool = false, canDelete: Bool = false, canRecall: Bool = false, canPin: Bool = false, canUnpin: Bool = false, canReact: Bool = false, canMultiSelect: Bool = false, canSave: Bool = false, canResend: Bool = false) {
        self.canReply = canReply
        self.canForward = canForward
        self.canCopy = canCopy
        self.canEdit = canEdit
        self.canDelete = canDelete
        self.canRecall = canRecall
        self.canPin = canPin
        self.canUnpin = canUnpin
        self.canReact = canReact
        self.canMultiSelect = canMultiSelect
        self.canSave = canSave
        self.canResend = canResend
    }
}
