import Foundation

/// GENERATED. Do not edit by hand.
/// Request for prefetchGallery: a gallery opened on, or paged to, a picture message of an open timeline view.
public struct PrefetchGalleryRequest: Codable, Sendable {
    /// wire: `viewId`. Timeline view id returned from openTimeline that the gallery was opened from.
    public let viewId: String
    /// wire: `messageId`. Server or client id of the picture message the gallery shows; it must be a row of the view.
    public let messageId: String

    public init(viewId: String = "", messageId: String = "") {
        self.viewId = viewId
        self.messageId = messageId
    }
}
