package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// File cached on this device. Paths and updates are local to the active account.
public class MediaCacheEntry {
    // wire: `fileId`. 
    public let fileId: String
    // wire: `localPath`. 
    public let localPath: String
    // wire: `mimeType`. 
    public let mimeType: String
    // wire: `sizeBytes`. 
    public let sizeBytes: Int64
    // wire: `updatedAtMs`. 
    public let updatedAtMs: Int64

    public init(fileId!: String, localPath!: String, mimeType!: String, sizeBytes!: Int64, updatedAtMs!: Int64) {
        this.fileId = fileId
        this.localPath = localPath
        this.mimeType = mimeType
        this.sizeBytes = sizeBytes
        this.updatedAtMs = updatedAtMs
    }
}
