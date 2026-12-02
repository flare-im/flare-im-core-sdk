package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Response fields for UserFileDownloadResult.
public class UserFileDownloadResult {
    // wire: `savedVia`. Optional. 
    public let savedVia: ?String
    // wire: `path`. 
    public let path: String
    // wire: `directory`. 
    public let directory: String
    // wire: `fileName`. 
    public let fileName: String
    // wire: `sizeBytes`. 
    public let sizeBytes: UInt64
    // wire: `fromCache`. 
    public let fromCache: Bool
    // wire: `downloadKey`. 
    public let downloadKey: String

    public init(savedVia!: ?String, path!: String, directory!: String, fileName!: String, sizeBytes!: UInt64, fromCache!: Bool, downloadKey!: String) {
        this.savedVia = savedVia
        this.path = path
        this.directory = directory
        this.fileName = fileName
        this.sizeBytes = sizeBytes
        this.fromCache = fromCache
        this.downloadKey = downloadKey
    }
}
