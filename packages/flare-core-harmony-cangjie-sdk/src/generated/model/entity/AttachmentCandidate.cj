package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// One attachment in paste, drop or picker order.
public class AttachmentCandidate {
    // wire: `name`. File name with no directory components.
    public let name: String
    // wire: `mimeType`. Optional. Declared MIME; omitted, null and empty mean unknown.
    public let mimeType: ?String
    // wire: `sizeBytes`. Source size as a nonnegative safe JSON integer.
    public let sizeBytes: UInt64
    // wire: `headerBase64`. Leading bytes only, as standard padded base64. Include enough of the prefix to reach the image dimensions, up to 1 MiB.
    public let headerBase64: String
    // wire: `source`. The host entry point that supplied the candidate.
    public let source: AttachmentSource

    public init(name!: String, mimeType!: ?String, sizeBytes!: UInt64, headerBase64!: String, source!: AttachmentSource) {
        this.name = name
        this.mimeType = mimeType
        this.sizeBytes = sizeBytes
        this.headerBase64 = headerBase64
        this.source = source
    }
}
