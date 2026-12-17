import Foundation

/// GENERATED. Do not edit by hand.
/// What business code adds to the app icon badge under an opaque key.
public struct SetBadgeContributionRequest: Codable, Sendable {
    /// wire: `count`. Items the key adds to the badge; 0 removes the key.
    public let count: UInt32
    /// wire: `key`. The caller's own key, 1 to 128 bytes; setting it again replaces its count.
    public let key: String

    public init(count: UInt32 = 0, key: String = "") {
        self.count = count
        self.key = key
    }
}
