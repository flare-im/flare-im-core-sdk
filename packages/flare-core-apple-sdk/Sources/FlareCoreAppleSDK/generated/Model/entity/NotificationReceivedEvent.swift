import Foundation

/// GENERATED. Do not edit by hand.
/// A message for the notification surface (notification.received).
public struct NotificationReceivedEvent: Sendable {
    /// wire: `message`. The message to notify about.
    public let message: Message

    public init(message: Message) {
        self.message = message
    }
}
