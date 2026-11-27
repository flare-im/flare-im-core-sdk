import Foundation

/// GENERATED. Do not edit by hand.
/// message.forward answer.
public struct ForwardMessagesResponse: Codable, Sendable {
    /// wire: `failedTargetIds`. Targets that did not get every record, in request order.
    public let failedTargetIds: [String]
    /// wire: `deliveredKeys`. Every record of this pick sent so far; pass back to retry.
    public let deliveredKeys: [String]
    /// wire: `refusal`. Set when Core refused some or all sources.
    public let refusal: ForwardRefusal?

    public init(failedTargetIds: [String] = [], deliveredKeys: [String] = [], refusal: ForwardRefusal? = nil) {
        self.failedTargetIds = failedTargetIds
        self.deliveredKeys = deliveredKeys
        self.refusal = refusal
    }
}
