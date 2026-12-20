import Foundation

/// GENERATED. Do not edit by hand.
/// Local observation of one stable same-origin public cache URL. Registers before reading the initial snapshot; does not fetch. Keep the subscription ID and revision on this account session only.
public struct WatchMediaCacheRequest: Codable, Sendable {
    /// wire: `url`. Stable same-origin public media URL to observe in the local cache.
    public let url: String

    public init(url: String = "") {
        self.url = url
    }
}
