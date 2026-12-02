import Foundation

/// GENERATED. Do not edit by hand.
/// Local cache inventory, including the effective capacity limit in bytes.
public struct MediaCacheStats: Codable, Sendable {
    /// wire: `effectiveRoot`. 
    public let effectiveRoot: String
    /// wire: `defaultRoot`. 
    public let defaultRoot: String
    /// wire: `maxBytes`. 
    public let maxBytes: UInt64
    /// wire: `maxBytesIsDefault`. 
    public let maxBytesIsDefault: Bool
    /// wire: `totalBytes`. 
    public let totalBytes: Int64
    /// wire: `entryCount`. 
    public let entryCount: Int64
    /// wire: `cacheApiAvailable`. 
    public let cacheApiAvailable: Bool?

    public init(effectiveRoot: String = "", defaultRoot: String = "", maxBytes: UInt64 = 0, maxBytesIsDefault: Bool = false, totalBytes: Int64 = 0, entryCount: Int64 = 0, cacheApiAvailable: Bool? = nil) {
        self.effectiveRoot = effectiveRoot
        self.defaultRoot = defaultRoot
        self.maxBytes = maxBytes
        self.maxBytesIsDefault = maxBytesIsDefault
        self.totalBytes = totalBytes
        self.entryCount = entryCount
        self.cacheApiAvailable = cacheApiAvailable
    }
}
