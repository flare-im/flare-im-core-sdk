// GENERATED. Do not edit by hand.
// Module API: `events` — Typed SDK event stream.
import '../../model/model.dart';
import '../../listener/listener.dart';

/// Typed SDK event stream.
abstract interface class EventsApi {
  /// subscribeEvents maps to `flare_event_subscribe` via `ffi-symbol`. Operation: `event.subscribe`.
  Future<Map<String, Object?>> subscribeEvents(Map<String, Object?> request);
  /// subscribeEventsBatch maps to `flare_event_subscribe_batch` via `ffi-symbol`. Operation: `event.subscribe_batch`.
  Future<Map<String, Object?>> subscribeEventsBatch(Map<String, Object?> request);
  /// unsubscribe maps to `flare_event_unsubscribe` via `ffi-symbol`. Operation: `event.unsubscribe`.
  Future<void> unsubscribe(Map<String, Object?> request);
  /// unsubscribeAll maps to `flare_event_unsubscribe_all` via `ffi-symbol`. Operation: `event.unsubscribe_all`.
  Future<void> unsubscribeAll();
  /// Registers a listener object for typed SDK runtime notifications.
  EventSubscription addEventListener(FlareImEventListener listener);
  /// Removes one local listener registration.
  void removeEventListener(EventSubscription subscription);
  /// SDK initialization has started.
  EventSubscription onInitializing(EventCallback<LifecycleEvent> listener);
  /// SDK initialization completed successfully.
  EventSubscription onInitialized(EventCallback<LifecycleEvent> listener);
  /// SDK initialization failed.
  EventSubscription onInitFailed(EventCallback<LifecycleEvent> listener);
  /// SDK login completed successfully.
  EventSubscription onLoginSucceeded(EventCallback<LifecycleEvent> listener);
  /// SDK login failed.
  EventSubscription onLoginFailed(EventCallback<LifecycleEvent> listener);
  /// The current SDK session logged out.
  EventSubscription onLoggedOut(EventCallback<LifecycleEvent> listener);
  /// The SDK client has been disposed.
  EventSubscription onDisposed(EventCallback<LifecycleEvent> listener);
  /// The connection status changed (connection://status). Replace the held status whole and hand it to the Kit ConnectionNotice unchanged.
  EventSubscription onConnectionStatusChanged(EventCallback<ConnectionStatus> listener);
  /// The coarse sync state hint of the connection changed (connection.sync_state_changed).
  EventSubscription onConnectionSyncStateChanged(EventCallback<ConnectionSyncStateEvent> listener);
  /// The core estimated the server clock for the first time, or the estimate moved by a second or more (connection.server_clock). Use it instead of polling connection.get_server_clock.
  EventSubscription onServerClockChanged(EventCallback<ServerClockResponse> listener);
  /// A single message was received.
  EventSubscription onMessageReceived(EventCallback<MessageReceivedEvent> listener);
  /// A batch of messages was received.
  EventSubscription onMessageReceivedBatch(EventCallback<MessageReceivedBatchEvent> listener);
  /// A message send operation was acknowledged.
  EventSubscription onMessageSendAck(EventCallback<MessageSendAckEvent> listener);
  /// A message send operation failed.
  EventSubscription onMessageSendFailed(EventCallback<MessageSendFailedEvent> listener);
  /// A message was recalled.
  EventSubscription onMessageRecalled(EventCallback<MessageMutationEvent> listener);
  /// A message was edited.
  EventSubscription onMessageEdited(EventCallback<MessageMutationEvent> listener);
  /// A message was deleted.
  EventSubscription onMessageDeleted(EventCallback<MessageMutationEvent> listener);
  /// A message read receipt changed.
  EventSubscription onMessageReadReceipt(EventCallback<ReadReceiptEvent> listener);
  /// A message reaction changed.
  EventSubscription onMessageReactionChanged(EventCallback<ReactionChangedEvent> listener);
  /// A conversation input or typing status changed.
  EventSubscription onInputStatusChanged(EventCallback<TypingEvent> listener);
  /// Aggregated typing status changed for a large conversation.
  EventSubscription onTypingAggregateChanged(EventCallback<TypingAggregateEvent> listener);
  /// A retention (burn-after-read) countdown started for a message.
  EventSubscription onMessageRetentionScheduled(EventCallback<MessageMutationEvent> listener);
  /// A retention countdown ran out: hide the message.
  EventSubscription onMessageRetentionExpired(EventCallback<MessageMutationEvent> listener);
  /// A retained message was purged from the device.
  EventSubscription onMessageRetentionPurged(EventCallback<MessageMutationEvent> listener);
  /// A message was pinned.
  EventSubscription onMessagePinned(EventCallback<MessageMutationEvent> listener);
  /// A message was unpinned.
  EventSubscription onMessageUnpinned(EventCallback<MessageMutationEvent> listener);
  /// A user marked a message.
  EventSubscription onMessageMarked(EventCallback<MessageMutationEvent> listener);
  /// A user removed a mark from a message.
  EventSubscription onMessageUnmarked(EventCallback<MessageMutationEvent> listener);
  /// Plugin card state on a local message changed: the shared layer Core publishes for the card's entity (events, sync, the caller's own result) or the viewer's local layer. Re-present that message with its messageId; version is the local layer's when that changed, the shared layer's otherwise.
  EventSubscription onMessagePluginStateChanged(EventCallback<MessageMutationEvent> listener);
  /// Read summaries of your own messages in a group changed; reread those messages if you read the message list yourself.
  EventSubscription onMessageReadSummariesChanged(EventCallback<ReadSummariesChangedEvent> listener);
  /// A presence hint arrived (message.presence_changed); display is the core projection to show.
  EventSubscription onPresenceChanged(EventCallback<PresenceChangedEvent> listener);
  /// A custom domain event arrived in a conversation (message.custom).
  EventSubscription onMessageCustomEvent(EventCallback<MessageCustomEvent> listener);
  /// A core observable view changed: the next revision, as a delta or a snapshot.
  EventSubscription onViewUpdated(EventCallback<ViewUpdate> listener);
  /// A new conversation was created or discovered.
  EventSubscription onNewConversation(EventCallback<ConversationEvent> listener);
  /// The conversation list finished a sync; conversationIds lists the conversations it brought.
  EventSubscription onConversationsSynced(EventCallback<ConversationEvent> listener);
  /// Important conversation fields changed.
  EventSubscription onConversationChanged(EventCallback<ConversationEvent> listener);
  /// The total unread message count changed.
  EventSubscription onTotalUnreadMessageCountChanged(EventCallback<ConversationEvent> listener);
  /// A conversation was deleted.
  EventSubscription onConversationDeleted(EventCallback<ConversationEvent> listener);
  /// Server conversation or message sync started.
  EventSubscription onSyncServerStart(EventCallback<SyncEvent> listener);
  /// Server conversation or message sync finished.
  EventSubscription onSyncServerFinish(EventCallback<SyncEvent> listener);
  /// Server conversation or message sync failed.
  EventSubscription onSyncServerFailed(EventCallback<SyncEvent> listener);
  /// Server sync progress changed.
  EventSubscription onSyncProgress(EventCallback<ProgressEvent> listener);
  /// One task of a sync run completed.
  EventSubscription onSyncTaskCompleted(EventCallback<SyncEvent> listener);
  /// The state of a sync run changed.
  EventSubscription onSyncStateChanged(EventCallback<SyncEvent> listener);
  /// Events were dropped (droppedEvents) and the scope must be read again from the source.
  EventSubscription onSyncResyncNeeded(EventCallback<SyncEvent> listener);
  /// A sync run reached a readiness stage (LocalReady, ForegroundFresh, Converged or Degraded).
  EventSubscription onSyncReadiness(EventCallback<SyncEvent> listener);
  /// Media upload progress changed.
  EventSubscription onUploadProgress(EventCallback<ProgressEvent> listener);
  /// Media download progress changed.
  EventSubscription onDownloadProgress(EventCallback<ProgressEvent> listener);
  /// A plugin delivered a realtime packet to this user's online connections (im.realtime.deliver): online only, at most once, never stored. Expired packets and payloads that are not JSON objects never arrive. Route by pluginId and packetType.
  EventSubscription onPluginRealtime(EventCallback<PluginRealtimeEvent> listener);
  /// The app's plugin catalog changed (a plugin enabled, disabled or reconfigured). The SDK has already invalidated its plugin catalog; read plugin entries and configuration again. Arrives a random 0-3 s after the notice, with the notices of 3 s merged into one.
  EventSubscription onPluginCatalogChanged(EventCallback<PluginCatalogChangedEvent> listener);
  /// The engine asks the host to handle consent, captureDocument, pickFile, scanCode, locateOnce, collectSealed, viewProtected, reauthenticate or openFlow. Answer with completePluginCapabilityRequest({requestId, result}) within 10 minutes. closeFlow is a notification and does not require a response.
  EventSubscription onPluginCapabilityRequest(EventCallback<PluginCapabilityRequestEvent> listener);
  /// Something for an open web bundle page: post envelope (a bridge event) to the page as it is; close the page when close is set (withdrawn, suspended, disabled, replaced, evicted or signedOut).
  EventSubscription onPluginBundleEvent(EventCallback<PluginBundleEvent> listener);
  /// An extension published an event on the core event stream (extension.event, e.g. source update, eventType update.state): every one whose payload is a JSON object, in the order the core published them. Filter by source and eventType; unsubscribe the returned subscription when done.
  EventSubscription onExtensionEvent(EventCallback<ExtensionEvent> listener);
  /// A message arrived that belongs on the notification surface rather than in the chat timeline.
  EventSubscription onNotificationReceived(EventCallback<NotificationReceivedEvent> listener);
  /// Show a system notification, or replace the one with the same collapseId, while the platform presents alerts itself (foreground outside the focused conversation, or background when live alerts are active). Title and body are rendered in the app's language; sound and vibrate say whether to play the unified alert tone or vibrate.
  EventSubscription onNotificationPresent(EventCallback<NotificationPresentation> listener);
  /// Remove the notifications with these collapse ids (their conversations were read or deleted), or every notification of the app when all is true (the session ended).
  EventSubscription onNotificationClear(EventCallback<NotificationClearEvent> listener);
  /// Set the app badge to count, the unread total as the conversation list counts it. Reported when the total changes, after login and when the app returns to the foreground.
  EventSubscription onNotificationBadge(EventCallback<NotificationBadgeEvent> listener);
  /// The active account's notification settings are now locally available or their version changed. Reread the local settings projection.
  EventSubscription onNotificationSettingsUpdated(EventCallback<NotificationSettingsUpdatedEvent> listener);
}
