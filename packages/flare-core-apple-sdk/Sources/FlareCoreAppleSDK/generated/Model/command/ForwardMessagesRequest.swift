import Foundation

/// GENERATED. Do not edit by hand.
/// message.forward request.
public struct ForwardMessagesRequest: Codable, Sendable {
    /// wire: `targetIds`. Conversations to forward to, in order.
    public let targetIds: [String]
    /// wire: `sourceMessageIds`. The picked messages (client or server ids), in the order they go out.
    public let sourceMessageIds: [String]
    /// wire: `merge`. One merged record per target; false (default) forwards one record per message.
    public let merge: Bool?
    /// wire: `forwardTitle`. Title of a merged record; empty lets the kit name it.
    public let forwardTitle: String?
    /// wire: `deliveredKeys`. deliveredKeys of the previous answer for the same pick: those records are not sent again.
    public let deliveredKeys: [String]?

    public init(targetIds: [String] = [], sourceMessageIds: [String] = [], merge: Bool? = nil, forwardTitle: String? = nil, deliveredKeys: [String]? = nil) {
        self.targetIds = targetIds
        self.sourceMessageIds = sourceMessageIds
        self.merge = merge
        self.forwardTitle = forwardTitle
        self.deliveredKeys = deliveredKeys
    }
}
