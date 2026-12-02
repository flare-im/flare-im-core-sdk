package flare_core_harmony_cangjie_sdk.model.response

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Server-assigned media identifier, original metadata and optional public access URLs.
public class MediaUploadResponse {
    // wire: `fileId`. 
    public let fileId: String
    // wire: `fileName`. 
    public let fileName: String
    // wire: `mimeType`. 
    public let mimeType: String
    // wire: `size`. 
    public let size: Int64
    // wire: `url`. Optional. 
    public let url: ?String
    // wire: `cdnUrl`. Optional. 
    public let cdnUrl: ?String

    public init(fileId!: String, fileName!: String, mimeType!: String, size!: Int64, url!: ?String, cdnUrl!: ?String) {
        this.fileId = fileId
        this.fileName = fileName
        this.mimeType = mimeType
        this.size = size
        this.url = url
        this.cdnUrl = cdnUrl
    }
}
