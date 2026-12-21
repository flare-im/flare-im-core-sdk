package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// An actionable, display-only annotation of a timeline message body.
public class BodyLink {
    // wire: `path`. JSON Pointer from the content payload (message.content on the wire, message.content.data in the SDK). At any docJson field, continue into the parsed RichDoc. The empty pointer identifies a root link card.
    public let path: String
    // wire: `range`. Optional. Omitted for the entire RichDoc link node or link card.
    public let range: ?BodyLinkRange
    // wire: `rawUrl`. Complete source address on every span of a RichDoc link, before normalization. Use it for routing.
    public let rawUrl: String
    // wire: `target`. Destination and activation decision for the annotated text or node.
    public let target: BodyLinkTarget

    public init(path!: String, range!: ?BodyLinkRange, rawUrl!: String, target!: BodyLinkTarget) {
        this.path = path
        this.range = range
        this.rawUrl = rawUrl
        this.target = target
    }
}
