import Foundation

/// GENERATED. Do not edit by hand.
/// Single-use result. Do not log, persist or cache the content.
public struct OpenedMessage: Codable, Sendable {
    /// wire: `expired`. No content may be displayed.
    public let expired: Bool
    /// wire: `text`. Text for the current viewer.
    public let text: String?
    /// wire: `imageBase64`. Inline JPEG or PNG bytes as standard base64.
    public let imageBase64: String?
    /// wire: `firstTriggeredAt`. First authorized open in Unix milliseconds.
    public let firstTriggeredAt: Int64?
    /// wire: `expireAt`. Display deadline in Unix milliseconds.
    public let expireAt: Int64?
    /// wire: `remainingMs`. Remaining display time at delivery in milliseconds.
    public let remainingMs: Int64

    public init(expired: Bool = false, text: String? = nil, imageBase64: String? = nil, firstTriggeredAt: Int64? = nil, expireAt: Int64? = nil, remainingMs: Int64 = 0) {
        self.expired = expired
        self.text = text
        self.imageBase64 = imageBase64
        self.firstTriggeredAt = firstTriggeredAt
        self.expireAt = expireAt
        self.remainingMs = remainingMs
    }
}
