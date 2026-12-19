package flare_core_harmony_cangjie_sdk.listener

import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
// Optional callback surface for apps that prefer one listener object.
public interface FlareImEventListener {
    // SDK initialization has started.
    func onInitializing(event: LifecycleEvent): Unit
    // SDK initialization completed successfully.
    func onInitialized(event: LifecycleEvent): Unit
    // SDK initialization failed.
    func onInitFailed(event: LifecycleEvent): Unit
    // SDK login completed successfully.
    func onLoginSucceeded(event: LifecycleEvent): Unit
    // SDK login failed.
    func onLoginFailed(event: LifecycleEvent): Unit
    // The current SDK session logged out.
    func onLoggedOut(event: LifecycleEvent): Unit
    // The SDK client has been disposed.
    func onDisposed(event: LifecycleEvent): Unit
    // The connection status changed (connection://status). Replace the held status whole and hand it to the Kit ConnectionNotice unchanged.
    func onConnectionStatusChanged(event: ConnectionStatus): Unit
    // The coarse sync state hint of the connection changed (connection.sync_state_changed).
    func onConnectionSyncStateChanged(event: ConnectionSyncStateEvent): Unit
    // The core estimated the server clock for the first time, or the estimate moved by a second or more (connection.server_clock). Use it instead of polling connection.get_server_clock.
    func onServerClockChanged(event: ServerClockResponse): Unit
    // A single message was received.
    func onMessageReceived(event: MessageReceivedEvent): Unit
    // A batch of messages was received.
    func onMessageReceivedBatch(event: MessageReceivedBatchEvent): Unit
    // A message send operation was acknowledged.
    func onMessageSendAck(event: MessageSendAckEvent): Unit
    // A message send operation failed.
    func onMessageSendFailed(event: MessageSendFailedEvent): Unit
    // A message was recalled.
    func onMessageRecalled(event: MessageMutationEvent): Unit
    // A message was edited.
    func onMessageEdited(event: MessageMutationEvent): Unit
    // A message was deleted.
    func onMessageDeleted(event: MessageMutationEvent): Unit
    // A message read receipt changed.
    func onMessageReadReceipt(event: ReadReceiptEvent): Unit
    // A message reaction changed.
    func onMessageReactionChanged(event: ReactionChangedEvent): Unit
    // A conversation input or typing status changed.
    func onInputStatusChanged(event: TypingEvent): Unit
    // Aggregated typing status changed for a large conversation.
    func onTypingAggregateChanged(event: TypingAggregateEvent): Unit
    // A retention (burn-after-read) countdown started for a message.
    func onMessageRetentionScheduled(event: MessageMutationEvent): Unit
    // A retention countdown ran out: hide the message.
    func onMessageRetentionExpired(event: MessageMutationEvent): Unit
    // A retained message was purged from the device.
    func onMessageRetentionPurged(event: MessageMutationEvent): Unit
    // A message was pinned.
    func onMessagePinned(event: MessageMutationEvent): Unit
    // A message was unpinned.
    func onMessageUnpinned(event: MessageMutationEvent): Unit
    // A user marked a message.
    func onMessageMarked(event: MessageMutationEvent): Unit
    // A user removed a mark from a message.
    func onMessageUnmarked(event: MessageMutationEvent): Unit
    // Plugin card state on a local message changed: the shared layer Core publishes for the card's entity (events, sync, the caller's own result) or the viewer's local layer. Re-present that message with its messageId; version is the local layer's when that changed, the shared layer's otherwise.
    func onMessagePluginStateChanged(event: MessageMutationEvent): Unit
    // Read summaries of your own messages in a group changed; reread those messages if you read the message list yourself.
    func onMessageReadSummariesChanged(event: ReadSummariesChangedEvent): Unit
    // A presence hint arrived (message.presence_changed); display is the core projection to show.
    func onPresenceChanged(event: PresenceChangedEvent): Unit
    // A custom domain event arrived in a conversation (message.custom).
    func onMessageCustomEvent(event: MessageCustomEvent): Unit
    // A core observable view changed: the next revision, as a delta or a snapshot.
    func onViewUpdated(event: ViewUpdate): Unit
    // A new conversation was created or discovered.
    func onNewConversation(event: ConversationEvent): Unit
    // The conversation list finished a sync; conversationIds lists the conversations it brought.
    func onConversationsSynced(event: ConversationEvent): Unit
    // Important conversation fields changed.
    func onConversationChanged(event: ConversationEvent): Unit
    // The total unread message count changed.
    func onTotalUnreadMessageCountChanged(event: ConversationEvent): Unit
    // A conversation was deleted.
    func onConversationDeleted(event: ConversationEvent): Unit
    // Server conversation or message sync started.
    func onSyncServerStart(event: SyncEvent): Unit
    // Server conversation or message sync finished.
    func onSyncServerFinish(event: SyncEvent): Unit
    // Server conversation or message sync failed.
    func onSyncServerFailed(event: SyncEvent): Unit
    // Server sync progress changed.
    func onSyncProgress(event: ProgressEvent): Unit
    // One task of a sync run completed.
    func onSyncTaskCompleted(event: SyncEvent): Unit
    // The state of a sync run changed.
    func onSyncStateChanged(event: SyncEvent): Unit
    // Events were dropped (droppedEvents) and the scope must be read again from the source.
    func onSyncResyncNeeded(event: SyncEvent): Unit
    // A sync run reached a readiness stage (LocalReady, ForegroundFresh, Converged or Degraded).
    func onSyncReadiness(event: SyncEvent): Unit
    // Media upload progress changed.
    func onUploadProgress(event: ProgressEvent): Unit
    // Media download progress changed.
    func onDownloadProgress(event: ProgressEvent): Unit
    // A plugin delivered a realtime packet to this user's online connections (im.realtime.deliver): online only, at most once, never stored. Expired packets and payloads that are not JSON objects never arrive. Route by pluginId and packetType.
    func onPluginRealtime(event: PluginRealtimeEvent): Unit
    // The app's plugin catalog changed (a plugin enabled, disabled or reconfigured). The SDK has already invalidated its plugin catalog; read plugin entries and configuration again. Arrives a random 0-3 s after the notice, with the notices of 3 s merged into one.
    func onPluginCatalogChanged(event: PluginCatalogChangedEvent): Unit
    // The engine asks the host to handle consent, captureDocument, pickFile, scanCode, locateOnce, collectSealed, viewProtected, reauthenticate or openFlow. Answer with completePluginCapabilityRequest({requestId, result}) within 10 minutes. closeFlow is a notification and does not require a response.
    func onPluginCapabilityRequest(event: PluginCapabilityRequestEvent): Unit
    // Something for an open web bundle page: post envelope (a bridge event) to the page as it is; close the page when close is set (withdrawn, suspended, disabled, replaced, evicted or signedOut).
    func onPluginBundleEvent(event: PluginBundleEvent): Unit
    // An extension published an event on the core event stream (extension.event, e.g. source update, eventType update.state): every one whose payload is a JSON object, in the order the core published them. Filter by source and eventType; unsubscribe the returned subscription when done.
    func onExtensionEvent(event: ExtensionEvent): Unit
    // A message arrived that belongs on the notification surface rather than in the chat timeline.
    func onNotificationReceived(event: NotificationReceivedEvent): Unit
    // Show a system notification, or replace the one with the same collapseId, while the platform presents alerts itself (foreground outside the focused conversation, or background when live alerts are active). Title and body are rendered in the app's language; sound and vibrate say whether to play the unified alert tone or vibrate.
    func onNotificationPresent(event: NotificationPresentation): Unit
    // Remove the notifications with these collapse ids (their conversations were read or deleted), or every notification of the app when all is true (the session ended).
    func onNotificationClear(event: NotificationClearEvent): Unit
    // Set the app badge to count, the unread total as the conversation list counts it. Reported when the total changes, after login and when the app returns to the foreground.
    func onNotificationBadge(event: NotificationBadgeEvent): Unit
    // The active account's notification settings are now locally available or their version changed. Reread the local settings projection.
    func onNotificationSettingsUpdated(event: NotificationSettingsUpdatedEvent): Unit
}
