import Foundation

/// GENERATED. Do not edit by hand.
/// Wait for a strictly higher local commit revision. Re-reads the registered key only. A null snapshot means no newer revision arrived in 15 seconds; continue with the same afterRevision. Commits can coalesce.
public struct WaitMediaCacheCommitRequest: Codable, Sendable {
    /// wire: `subscriptionId`. Watch subscription identifier returned by watchCache.
    public let subscriptionId: String
    /// wire: `afterRevision`. Decimal u64 string of the last observed revision.
    public let afterRevision: String

    public init(subscriptionId: String = "", afterRevision: String = "") {
        self.subscriptionId = subscriptionId
        self.afterRevision = afterRevision
    }
}
