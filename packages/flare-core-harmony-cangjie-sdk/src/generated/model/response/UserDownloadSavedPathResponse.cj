package flare_core_harmony_cangjie_sdk.model.response

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Response fields for UserDownloadSavedPathResponse.
public class UserDownloadSavedPathResponse {
    // wire: `directory`. Optional. 
    public let directory: ?String
    // wire: `fileName`. Optional. 
    public let fileName: ?String
    // wire: `savedVia`. Optional. 
    public let savedVia: ?String
    // wire: `verified`. Optional. 
    public let verified: ?Bool
    // wire: `path`. Optional. 
    public let path: ?String

    public init(directory!: ?String, fileName!: ?String, savedVia!: ?String, verified!: ?Bool, path!: ?String) {
        this.directory = directory
        this.fileName = fileName
        this.savedVia = savedVia
        this.verified = verified
        this.path = path
    }
}
