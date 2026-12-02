package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Local cache inventory, including the effective capacity limit in bytes.
public class MediaCacheStats {
    // wire: `effectiveRoot`. 
    public let effectiveRoot: String
    // wire: `defaultRoot`. 
    public let defaultRoot: String
    // wire: `maxBytes`. 
    public let maxBytes: UInt64
    // wire: `maxBytesIsDefault`. 
    public let maxBytesIsDefault: Bool
    // wire: `totalBytes`. 
    public let totalBytes: Int64
    // wire: `entryCount`. 
    public let entryCount: Int64
    // wire: `cacheApiAvailable`. Optional. 
    public let cacheApiAvailable: ?Bool

    public init(effectiveRoot!: String, defaultRoot!: String, maxBytes!: UInt64, maxBytesIsDefault!: Bool, totalBytes!: Int64, entryCount!: Int64, cacheApiAvailable!: ?Bool) {
        this.effectiveRoot = effectiveRoot
        this.defaultRoot = defaultRoot
        this.maxBytes = maxBytes
        this.maxBytesIsDefault = maxBytesIsDefault
        this.totalBytes = totalBytes
        this.entryCount = entryCount
        this.cacheApiAvailable = cacheApiAvailable
    }
}
