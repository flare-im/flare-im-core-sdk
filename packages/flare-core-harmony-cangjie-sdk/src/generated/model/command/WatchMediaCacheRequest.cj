package flare_core_harmony_cangjie_sdk.model.command

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Local observation of one stable same-origin public cache URL. Registers before reading the initial snapshot; does not fetch. Keep the subscription ID and revision on this account session only.
public class WatchMediaCacheRequest {
    // wire: `url`. Stable same-origin public media URL to observe in the local cache.
    public let url: String

    public init(url!: String) {
        this.url = url
    }
}
