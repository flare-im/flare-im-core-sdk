// GENERATED. Do not edit by hand.
export 'common.dart';
export 'connection.dart';
export 'conversation.dart';
export 'extension.dart';
export 'lifecycle.dart';
export 'media.dart';
export 'message.dart';
export 'notification.dart';
export 'plugin.dart';
export 'sync.dart';
export 'view.dart';

import '../model/model.dart';
import 'connection.dart';
import 'conversation.dart';
import 'extension.dart';
import 'lifecycle.dart';
import 'media.dart';
import 'message.dart';
import 'notification.dart';
import 'plugin.dart';
import 'sync.dart';
import 'view.dart';

/// Optional callback surface for apps that prefer one listener object.
abstract class FlareImEventListener
    implements ConnectionEventListener, ConversationEventListener, ExtensionEventListener, LifecycleEventListener, MediaEventListener, MessageEventListener, NotificationEventListener, PluginEventListener, SyncEventListener, ViewEventListener {
  const FlareImEventListener();
  /// The connection status changed (connection://status). Replace the held status whole and hand it to the Kit ConnectionNotice unchanged.
  @override
  void onConnectionStatusChanged(ConnectionStatus event) {}
  /// The coarse sync state hint of the connection changed (connection.sync_state_changed).
  @override
  void onConnectionSyncStateChanged(ConnectionSyncStateEvent event) {}
  /// The core estimated the server clock for the first time, or the estimate moved by a second or more (connection.server_clock). Use it instead of polling connection.get_server_clock.
  @override
  void onServerClockChanged(ServerClockResponse event) {}
  /// A new conversation was created or discovered.
  @override
  void onNewConversation(ConversationEvent event) {}
  /// The conversation list finished a sync; conversationIds lists the conversations it brought.
  @override
  void onConversationsSynced(ConversationEvent event) {}
  /// Important conversation fields changed.
  @override
  void onConversationChanged(ConversationEvent event) {}
  /// The total unread message count changed.
  @override
  void onTotalUnreadMessageCountChanged(ConversationEvent event) {}
  /// A conversation was deleted.
  @override
  void onConversationDeleted(ConversationEvent event) {}
  /// An extension published an event on the core event stream (extension.event, e.g. source update, eventType update.state): every one whose payload is a JSON object, in the order the core published them. Filter by source and eventType; unsubscribe the returned subscription when done.
  @override
  void onExtensionEvent(ExtensionEvent event) {}
  /// SDK initialization has started.
  @override
  void onInitializing(LifecycleEvent event) {}
  /// SDK initialization completed successfully.
  @override
  void onInitialized(LifecycleEvent event) {}
  /// SDK initialization failed.
  @override
  void onInitFailed(LifecycleEvent event) {}
  /// SDK login completed successfully.
  @override
  void onLoginSucceeded(LifecycleEvent event) {}
  /// SDK login failed.
  @override
  void onLoginFailed(LifecycleEvent event) {}
  /// The current SDK session logged out.
  @override
  void onLoggedOut(LifecycleEvent event) {}
  /// The SDK client has been disposed.
  @override
  void onDisposed(LifecycleEvent event) {}
  /// Media upload progress changed.
  @override
  void onUploadProgress(ProgressEvent event) {}
  /// Media download progress changed.
  @override
  void onDownloadProgress(ProgressEvent event) {}
  /// A single message was received.
  @override
  void onMessageReceived(MessageReceivedEvent event) {}
  /// A batch of messages was received.
  @override
  void onMessageReceivedBatch(MessageReceivedBatchEvent event) {}
  /// A message send operation was acknowledged.
  @override
  void onMessageSendAck(MessageSendAckEvent event) {}
  /// A message send operation failed.
  @override
  void onMessageSendFailed(MessageSendFailedEvent event) {}
  /// A message was recalled.
  @override
  void onMessageRecalled(MessageMutationEvent event) {}
  /// A message was edited.
  @override
  void onMessageEdited(MessageMutationEvent event) {}
  /// A message was deleted.
  @override
  void onMessageDeleted(MessageMutationEvent event) {}
  /// A message read receipt changed.
  @override
  void onMessageReadReceipt(ReadReceiptEvent event) {}
  /// A message reaction changed.
  @override
  void onMessageReactionChanged(ReactionChangedEvent event) {}
  /// A conversation input or typing status changed.
  @override
  void onInputStatusChanged(TypingEvent event) {}
  /// Aggregated typing status changed for a large conversation.
  @override
  void onTypingAggregateChanged(TypingAggregateEvent event) {}
  /// A retention (burn-after-read) countdown started for a message.
  @override
  void onMessageRetentionScheduled(MessageMutationEvent event) {}
  /// A retention countdown ran out: hide the message.
  @override
  void onMessageRetentionExpired(MessageMutationEvent event) {}
  /// A retained message was purged from the device.
  @override
  void onMessageRetentionPurged(MessageMutationEvent event) {}
  /// A message was pinned.
  @override
  void onMessagePinned(MessageMutationEvent event) {}
  /// A message was unpinned.
  @override
  void onMessageUnpinned(MessageMutationEvent event) {}
  /// A user marked a message.
  @override
  void onMessageMarked(MessageMutationEvent event) {}
  /// A user removed a mark from a message.
  @override
  void onMessageUnmarked(MessageMutationEvent event) {}
  /// Plugin card state on a local message changed: the shared layer Core publishes for the card's entity (events, sync, the caller's own result) or the viewer's local layer. Re-present that message with its messageId; version is the local layer's when that changed, the shared layer's otherwise.
  @override
  void onMessagePluginStateChanged(MessageMutationEvent event) {}
  /// Read summaries of your own messages in a group changed; reread those messages if you read the message list yourself.
  @override
  void onMessageReadSummariesChanged(ReadSummariesChangedEvent event) {}
  /// A presence hint arrived (message.presence_changed); display is the core projection to show.
  @override
  void onPresenceChanged(PresenceChangedEvent event) {}
  /// A custom domain event arrived in a conversation (message.custom).
  @override
  void onMessageCustomEvent(MessageCustomEvent event) {}
  /// A message arrived that belongs on the notification surface rather than in the chat timeline.
  @override
  void onNotificationReceived(NotificationReceivedEvent event) {}
  /// Show a system notification, or replace the one with the same collapseId, while the platform presents alerts itself (foreground outside the focused conversation, or background when live alerts are active). Title and body are rendered in the app's language; sound and vibrate say whether to play the unified alert tone or vibrate.
  @override
  void onNotificationPresent(NotificationPresentation event) {}
  /// Remove the notifications with these collapse ids (their conversations were read or deleted), or every notification of the app when all is true (the session ended).
  @override
  void onNotificationClear(NotificationClearEvent event) {}
  /// Set the app badge to count, the unread total as the conversation list counts it. Reported when the total changes, after login and when the app returns to the foreground.
  @override
  void onNotificationBadge(NotificationBadgeEvent event) {}
  /// The active account's notification settings are now locally available or their version changed. Reread the local settings projection.
  @override
  void onNotificationSettingsUpdated(NotificationSettingsUpdatedEvent event) {}
  /// A plugin delivered a realtime packet to this user's online connections (im.realtime.deliver): online only, at most once, never stored. Expired packets and payloads that are not JSON objects never arrive. Route by pluginId and packetType.
  @override
  void onPluginRealtime(PluginRealtimeEvent event) {}
  /// The app's plugin catalog changed (a plugin enabled, disabled or reconfigured). The SDK has already invalidated its plugin catalog; read plugin entries and configuration again. Arrives a random 0-3 s after the notice, with the notices of 3 s merged into one.
  @override
  void onPluginCatalogChanged(PluginCatalogChangedEvent event) {}
  /// The engine asks the host to handle consent, captureDocument, pickFile, scanCode, locateOnce, collectSealed, viewProtected, reauthenticate or openFlow. Answer with completePluginCapabilityRequest({requestId, result}) within 10 minutes. closeFlow is a notification and does not require a response.
  @override
  void onPluginCapabilityRequest(PluginCapabilityRequestEvent event) {}
  /// Something for an open web bundle page: post envelope (a bridge event) to the page as it is; close the page when close is set (withdrawn, suspended, disabled, replaced, evicted or signedOut).
  @override
  void onPluginBundleEvent(PluginBundleEvent event) {}
  /// Server conversation or message sync started.
  @override
  void onSyncServerStart(SyncEvent event) {}
  /// Server conversation or message sync finished.
  @override
  void onSyncServerFinish(SyncEvent event) {}
  /// Server conversation or message sync failed.
  @override
  void onSyncServerFailed(SyncEvent event) {}
  /// Server sync progress changed.
  @override
  void onSyncProgress(ProgressEvent event) {}
  /// One task of a sync run completed.
  @override
  void onSyncTaskCompleted(SyncEvent event) {}
  /// The state of a sync run changed.
  @override
  void onSyncStateChanged(SyncEvent event) {}
  /// Events were dropped (droppedEvents) and the scope must be read again from the source.
  @override
  void onSyncResyncNeeded(SyncEvent event) {}
  /// A sync run reached a readiness stage (LocalReady, ForegroundFresh, Converged or Degraded).
  @override
  void onSyncReadiness(SyncEvent event) {}
  /// A core observable view changed: the next revision, as a delta or a snapshot.
  @override
  void onViewUpdated(ViewUpdate event) {}
}
