import Foundation

/// GENERATED. Do not edit by hand.
/// Application card envelope. Payload bytes and action descriptors are supplied by the owner of the card type.
public struct AppCardContentPayload: Codable, Sendable {
    /// wire: `appId`. 
    public let appId: String
    /// wire: `cardType`. 
    public let cardType: String
    /// wire: `title`. 
    public let title: String
    /// wire: `subtitle`. 
    public let subtitle: String
    /// wire: `summary`. 
    public let summary: String
    /// wire: `thumbnailUrl`. 
    public let thumbnailUrl: String
    /// wire: `payloadSchema`. 
    public let payloadSchema: String
    /// wire: `payload`. 
    public let payload: [UInt32]
    /// wire: `actions`. 
    public let actions: [AppCardActionPayload]
    /// wire: `attributes`. 
    public let attributes: [String: String]

    public init(appId: String = "", cardType: String = "", title: String = "", subtitle: String = "", summary: String = "", thumbnailUrl: String = "", payloadSchema: String = "", payload: [UInt32] = [], actions: [AppCardActionPayload] = [], attributes: [String: String] = [:]) {
        self.appId = appId
        self.cardType = cardType
        self.title = title
        self.subtitle = subtitle
        self.summary = summary
        self.thumbnailUrl = thumbnailUrl
        self.payloadSchema = payloadSchema
        self.payload = payload
        self.actions = actions
        self.attributes = attributes
    }
}
