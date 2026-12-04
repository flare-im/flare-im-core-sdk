import Foundation

/// GENERATED. Do not edit by hand.
/// Where the media of an outgoing message comes from. uploaded: the media service file id. path: a local file path (Unix, Windows or UNC). uri: a platform URI (file://, content://, ph://, assets-library://, rnfs://, wxfile://, uni://, asset://). blob: a browser blob: URL or a data:<mime>;name=<encoded name>;size=<bytes>;base64,... URL. Core never guesses the kind from the text.
public struct MediaSource: Codable, Sendable {
    /// wire: `kind`. Which kind of string value is.
    public let kind: MediaSourceKind
    /// wire: `value`. The uploaded id, path, URI or URL.
    public let value: String

    public init(kind: MediaSourceKind, value: String = "") {
        self.kind = kind
        self.value = value
    }
}
