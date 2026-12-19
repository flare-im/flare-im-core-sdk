import Foundation

/// GENERATED. Do not edit by hand.
/// Notification listener callbacks.
public protocol NotificationEventListener: AnyObject {
    /// A message arrived that belongs on the notification surface rather than in the chat timeline.
    func onNotificationReceived(_ event: NotificationReceivedEvent)
    /// Show a system notification, or replace the one with the same collapseId, while the platform presents alerts itself (foreground outside the focused conversation, or background when live alerts are active). Title and body are rendered in the app's language; sound and vibrate say whether to play the unified alert tone or vibrate.
    func onNotificationPresent(_ event: NotificationPresentation)
    /// Remove the notifications with these collapse ids (their conversations were read or deleted), or every notification of the app when all is true (the session ended).
    func onNotificationClear(_ event: NotificationClearEvent)
    /// Set the app badge to count, the unread total as the conversation list counts it. Reported when the total changes, after login and when the app returns to the foreground.
    func onNotificationBadge(_ event: NotificationBadgeEvent)
    /// The active account's notification settings are now locally available or their version changed. Reread the local settings projection.
    func onNotificationSettingsUpdated(_ event: NotificationSettingsUpdatedEvent)
}

public extension NotificationEventListener {
    func onNotificationReceived(_ event: NotificationReceivedEvent) {}
    func onNotificationPresent(_ event: NotificationPresentation) {}
    func onNotificationClear(_ event: NotificationClearEvent) {}
    func onNotificationBadge(_ event: NotificationBadgeEvent) {}
    func onNotificationSettingsUpdated(_ event: NotificationSettingsUpdatedEvent) {}
}
