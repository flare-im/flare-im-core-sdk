package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Where one saved file landed.
public class SavedMediaFile {
    // wire: `path`. The saved file (absolute path).
    public let path: String
    // wire: `directory`. The folder it is in.
    public let directory: String
    // wire: `fileName`. The name it was saved under (a number is added when the name was taken).
    public let fileName: String
    // wire: `sizeBytes`. Size of the saved file.
    public let sizeBytes: UInt64
    // wire: `fromCache`. Copied from the local media cache instead of downloaded.
    public let fromCache: Bool
    // wire: `downloadKey`. The transfer key. Saves to the user's download location also record the saved path under this key.
    public let downloadKey: String

    public init(path!: String, directory!: String, fileName!: String, sizeBytes!: UInt64, fromCache!: Bool, downloadKey!: String) {
        this.path = path
        this.directory = directory
        this.fileName = fileName
        this.sizeBytes = sizeBytes
        this.fromCache = fromCache
        this.downloadKey = downloadKey
    }
}
