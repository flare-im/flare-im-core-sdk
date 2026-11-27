import Foundation

/// GENERATED. Do not edit by hand.
/// media.save_message_media answer.
public struct SaveMessageMediaResponse: Codable, Sendable {
    /// wire: `saved`. One entry per saved file, in message order.
    public let saved: [SavedMediaFile]

    public init(saved: [SavedMediaFile] = []) {
        self.saved = saved
    }
}
