package flare_core_harmony_cangjie_sdk.model.content

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Application card envelope. Payload bytes and action descriptors are supplied by the owner of the card type.
public class AppCardContentPayload {
    // wire: `appId`. 
    public let appId: String
    // wire: `cardType`. 
    public let cardType: String
    // wire: `title`. 
    public let title: String
    // wire: `subtitle`. 
    public let subtitle: String
    // wire: `summary`. 
    public let summary: String
    // wire: `thumbnailUrl`. 
    public let thumbnailUrl: String
    // wire: `payloadSchema`. 
    public let payloadSchema: String
    // wire: `payload`. 
    public let payload: String
    // wire: `actions`. 
    public let actions: String
    // wire: `attributes`. 
    public let attributes: String

    public init(appId!: String, cardType!: String, title!: String, subtitle!: String, summary!: String, thumbnailUrl!: String, payloadSchema!: String, payload!: String, actions!: String, attributes!: String) {
        this.appId = appId
        this.cardType = cardType
        this.title = title
        this.subtitle = subtitle
        this.summary = summary
        this.thumbnailUrl = thumbnailUrl
        this.payloadSchema = payloadSchema
        this.payload = payload
        this.actions = actions
        this.attributes = attributes
    }
}
