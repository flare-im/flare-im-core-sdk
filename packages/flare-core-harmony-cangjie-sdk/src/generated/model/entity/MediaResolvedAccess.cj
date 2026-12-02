package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Local cache location or a short-lived remote access URL.
public class MediaResolvedAccess {
    // wire: `source`. 
    public let source: String
    // wire: `localPath`. Optional. 
    public let localPath: ?String
    // wire: `remote`. Optional. 
    public let remote: ?MediaAccessUrl

    public init(source!: String, localPath!: ?String, remote!: ?MediaAccessUrl) {
        this.source = source
        this.localPath = localPath
        this.remote = remote
    }
}
