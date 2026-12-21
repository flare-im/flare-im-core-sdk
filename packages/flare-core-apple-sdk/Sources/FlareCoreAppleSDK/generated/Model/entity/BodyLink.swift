import Foundation

/// GENERATED. Do not edit by hand.
/// An actionable, display-only annotation of a timeline message body.
public struct BodyLink: Codable, Sendable {
    /// wire: `path`. JSON Pointer from the content payload (message.content on the wire, message.content.data in the SDK). At any docJson field, continue into the parsed RichDoc. The empty pointer identifies a root link card.
    public let path: String
    /// wire: `range`. Omitted for the entire RichDoc link node or link card.
    public let range: BodyLinkRange?
    /// wire: `rawUrl`. Complete source address on every span of a RichDoc link, before normalization. Use it for routing.
    public let rawUrl: String
    /// wire: `target`. Destination and activation decision for the annotated text or node.
    public let target: BodyLinkTarget

    public init(path: String = "", range: BodyLinkRange? = nil, rawUrl: String = "", target: BodyLinkTarget) {
        self.path = path
        self.range = range
        self.rawUrl = rawUrl
        self.target = target
    }
}
