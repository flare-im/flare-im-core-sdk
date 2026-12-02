package flare_core_harmony_cangjie_sdk.listener

import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
public interface ConnectionStatusCallback {
    func handle(event: ConnectionStatus): Unit
}

public interface ConnectionSyncStateEventCallback {
    func handle(event: ConnectionSyncStateEvent): Unit
}

public interface ConversationEventCallback {
    func handle(event: ConversationEvent): Unit
}

public interface ExtensionEventCallback {
    func handle(event: ExtensionEvent): Unit
}

public interface LifecycleEventCallback {
    func handle(event: LifecycleEvent): Unit
}

public interface MessageCustomEventCallback {
    func handle(event: MessageCustomEvent): Unit
}

public interface MessageMutationEventCallback {
    func handle(event: MessageMutationEvent): Unit
}

public interface MessageReceivedBatchEventCallback {
    func handle(event: MessageReceivedBatchEvent): Unit
}

public interface MessageReceivedEventCallback {
    func handle(event: MessageReceivedEvent): Unit
}

public interface MessageSendAckEventCallback {
    func handle(event: MessageSendAckEvent): Unit
}

public interface MessageSendFailedEventCallback {
    func handle(event: MessageSendFailedEvent): Unit
}

public interface NotificationBadgeEventCallback {
    func handle(event: NotificationBadgeEvent): Unit
}

public interface NotificationClearEventCallback {
    func handle(event: NotificationClearEvent): Unit
}

public interface NotificationPresentationCallback {
    func handle(event: NotificationPresentation): Unit
}

public interface NotificationReceivedEventCallback {
    func handle(event: NotificationReceivedEvent): Unit
}

public interface NotificationSettingsUpdatedEventCallback {
    func handle(event: NotificationSettingsUpdatedEvent): Unit
}

public interface PluginBundleEventCallback {
    func handle(event: PluginBundleEvent): Unit
}

public interface PluginCapabilityRequestEventCallback {
    func handle(event: PluginCapabilityRequestEvent): Unit
}

public interface PluginCatalogChangedEventCallback {
    func handle(event: PluginCatalogChangedEvent): Unit
}

public interface PluginRealtimeEventCallback {
    func handle(event: PluginRealtimeEvent): Unit
}

public interface PresenceChangedEventCallback {
    func handle(event: PresenceChangedEvent): Unit
}

public interface ProgressEventCallback {
    func handle(event: ProgressEvent): Unit
}

public interface ReactionChangedEventCallback {
    func handle(event: ReactionChangedEvent): Unit
}

public interface ReadReceiptEventCallback {
    func handle(event: ReadReceiptEvent): Unit
}

public interface ReadSummariesChangedEventCallback {
    func handle(event: ReadSummariesChangedEvent): Unit
}

public interface ServerClockResponseCallback {
    func handle(event: ServerClockResponse): Unit
}

public interface SyncEventCallback {
    func handle(event: SyncEvent): Unit
}

public interface TypingAggregateEventCallback {
    func handle(event: TypingAggregateEvent): Unit
}

public interface TypingEventCallback {
    func handle(event: TypingEvent): Unit
}

public interface ViewUpdateCallback {
    func handle(event: ViewUpdate): Unit
}
