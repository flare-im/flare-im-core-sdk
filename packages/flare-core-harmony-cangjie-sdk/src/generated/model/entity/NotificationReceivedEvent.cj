package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// A message for the notification surface (notification.received).
public class NotificationReceivedEvent {
    // wire: `message`. The message to notify about.
    public let message: Message

    public init(message!: Message) {
        this.message = message
    }
}
