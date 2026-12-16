import Foundation

/// GENERATED. Do not edit by hand.
/// Audio message payload.
public struct AudioContentPayload: Codable, Sendable {
    /// wire: `audioId`. Uploaded audio id.
    public let audioId: String?
    /// wire: `source`. Audio source.
    public let source: MediaSourceInfo?
    /// wire: `durationMs`. Duration.
    public let durationMs: Int32?
    /// wire: `localPath`. This device's cached copy of the file, written by the core when it reads a message; absent until the file is cached. Never sent or accepted on input.
    public let localPath: String?

    public init(audioId: String? = nil, source: MediaSourceInfo? = nil, durationMs: Int32? = nil, localPath: String? = nil) {
        self.audioId = audioId
        self.source = source
        self.durationMs = durationMs
        self.localPath = localPath
    }
}
