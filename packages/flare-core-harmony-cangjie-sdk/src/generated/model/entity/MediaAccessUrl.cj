package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Response fields for MediaAccessUrl.
public class MediaAccessUrl {
    // wire: `url`. 
    public let url: String
    // wire: `cdnUrl`. Optional. 
    public let cdnUrl: ?String

    public init(url!: String, cdnUrl!: ?String) {
        this.url = url
        this.cdnUrl = cdnUrl
    }
}
