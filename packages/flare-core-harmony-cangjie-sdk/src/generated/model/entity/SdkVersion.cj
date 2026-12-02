package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Response fields for SdkVersion.
public class SdkVersion {
    // wire: `version`. 
    public let version: String
    // wire: `runtime`. Optional. 
    public let runtime: ?String

    public init(version!: String, runtime!: ?String) {
        this.version = version
        this.runtime = runtime
    }
}
