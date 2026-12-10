package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// 
public class PluginProtectedFile {
    // wire: `contentType`. 
    public let contentType: String
    // wire: `bytes`. Each byte is 0–255. Maximum 4 MiB. Keep only in memory.
    public let bytes: String

    public init(contentType!: String, bytes!: String) {
        this.contentType = contentType
        this.bytes = bytes
    }
}
