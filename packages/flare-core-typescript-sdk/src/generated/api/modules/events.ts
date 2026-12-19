/**
 * GENERATED. Do not edit by hand.
 *
 * Module API: `events` — Typed SDK event stream.
 */
import type { EventCallback, EventSubscription, FlareImEventListener } from '../../listener';
import type { ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, ExtensionEvent, LifecycleEvent, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, NotificationSettingsUpdatedEvent, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, ServerClockResponse, SyncEvent, TypingAggregateEvent, TypingEvent, ViewUpdate } from '../../model';
import type { SubscribeEventsRequest, Subscription, UnsubscribeRequest } from '../types';

/** Typed SDK event stream. */
export interface EventsApi {
  /** subscribeEvents maps to `flare_event_subscribe` via `ffi-symbol`. Operation: `event.subscribe`. */
  subscribeEvents(request: SubscribeEventsRequest): Promise<Subscription>;
  /** subscribeEventsBatch maps to `flare_event_subscribe_batch` via `ffi-symbol`. Operation: `event.subscribe_batch`. */
  subscribeEventsBatch(request: SubscribeEventsRequest): Promise<Subscription>;
  /** unsubscribe maps to `flare_event_unsubscribe` via `ffi-symbol`. Operation: `event.unsubscribe`. */
  unsubscribe(request: UnsubscribeRequest): Promise<void>;
  /** unsubscribeAll maps to `flare_event_unsubscribe_all` via `ffi-symbol`. Operation: `event.unsubscribe_all`. */
  unsubscribeAll(): Promise<void>;
  /** Registers a listener object for typed SDK runtime notifications. */
  addEventListener(listener: FlareImEventListener): EventSubscription;
  /** Removes one local listener registration. */
  removeEventListener(subscription: EventSubscription): void;
  /** SDK initialization has started. */
  onInitializing(listener: EventCallback<LifecycleEvent>): EventSubscription;
  /** SDK initialization completed successfully. */
  onInitialized(listener: EventCallback<LifecycleEvent>): EventSubscription;
  /** SDK initialization failed. */
  onInitFailed(listener: EventCallback<LifecycleEvent>): EventSubscription;
  /** SDK login completed successfully. */
  onLoginSucceeded(listener: EventCallback<LifecycleEvent>): EventSubscription;
  /** SDK login failed. */
  onLoginFailed(listener: EventCallback<LifecycleEvent>): EventSubscription;
  /** The current SDK session logged out. */
  onLoggedOut(listener: EventCallback<LifecycleEvent>): EventSubscription;
  /** The SDK client has been disposed. */
  onDisposed(listener: EventCallback<LifecycleEvent>): EventSubscription;
  /** The connection status changed (connection://status). Replace the held status whole and hand it to the Kit ConnectionNotice unchanged. */
  onConnectionStatusChanged(listener: EventCallback<ConnectionStatus>): EventSubscription;
  /** The coarse sync state hint of the connection changed (connection.sync_state_changed). */
  onConnectionSyncStateChanged(listener: EventCallback<ConnectionSyncStateEvent>): EventSubscription;
  /** The core estimated the server clock for the first time, or the estimate moved by a second or more (connection.server_clock). Use it instead of polling connection.get_server_clock. */
  onServerClockChanged(listener: EventCallback<ServerClockResponse>): EventSubscription;
  /** A single message was received. */
  onMessageReceived(listener: EventCallback<MessageReceivedEvent>): EventSubscription;
  /** A batch of messages was received. */
  onMessageReceivedBatch(listener: EventCallback<MessageReceivedBatchEvent>): EventSubscription;
  /** A message send operation was acknowledged. */
  onMessageSendAck(listener: EventCallback<MessageSendAckEvent>): EventSubscription;
  /** A message send operation failed. */
  onMessageSendFailed(listener: EventCallback<MessageSendFailedEvent>): EventSubscription;
  /** A message was recalled. */
  onMessageRecalled(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** A message was edited. */
  onMessageEdited(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** A message was deleted. */
  onMessageDeleted(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** A message read receipt changed. */
  onMessageReadReceipt(listener: EventCallback<ReadReceiptEvent>): EventSubscription;
  /** A message reaction changed. */
  onMessageReactionChanged(listener: EventCallback<ReactionChangedEvent>): EventSubscription;
  /** A conversation input or typing status changed. */
  onInputStatusChanged(listener: EventCallback<TypingEvent>): EventSubscription;
  /** Aggregated typing status changed for a large conversation. */
  onTypingAggregateChanged(listener: EventCallback<TypingAggregateEvent>): EventSubscription;
  /** A retention (burn-after-read) countdown started for a message. */
  onMessageRetentionScheduled(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** A retention countdown ran out: hide the message. */
  onMessageRetentionExpired(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** A retained message was purged from the device. */
  onMessageRetentionPurged(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** A message was pinned. */
  onMessagePinned(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** A message was unpinned. */
  onMessageUnpinned(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** A user marked a message. */
  onMessageMarked(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** A user removed a mark from a message. */
  onMessageUnmarked(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** Plugin card state on a local message changed: the shared layer Core publishes for the card's entity (events, sync, the caller's own result) or the viewer's local layer. Re-present that message with its messageId; version is the local layer's when that changed, the shared layer's otherwise. */
  onMessagePluginStateChanged(listener: EventCallback<MessageMutationEvent>): EventSubscription;
  /** Read summaries of your own messages in a group changed; reread those messages if you read the message list yourself. */
  onMessageReadSummariesChanged(listener: EventCallback<ReadSummariesChangedEvent>): EventSubscription;
  /** A presence hint arrived (message.presence_changed); display is the core projection to show. */
  onPresenceChanged(listener: EventCallback<PresenceChangedEvent>): EventSubscription;
  /** A custom domain event arrived in a conversation (message.custom). */
  onMessageCustomEvent(listener: EventCallback<MessageCustomEvent>): EventSubscription;
  /** A core observable view changed: the next revision, as a delta or a snapshot. */
  onViewUpdated(listener: EventCallback<ViewUpdate>): EventSubscription;
  /** A new conversation was created or discovered. */
  onNewConversation(listener: EventCallback<ConversationEvent>): EventSubscription;
  /** The conversation list finished a sync; conversationIds lists the conversations it brought. */
  onConversationsSynced(listener: EventCallback<ConversationEvent>): EventSubscription;
  /** Important conversation fields changed. */
  onConversationChanged(listener: EventCallback<ConversationEvent>): EventSubscription;
  /** The total unread message count changed. */
  onTotalUnreadMessageCountChanged(listener: EventCallback<ConversationEvent>): EventSubscription;
  /** A conversation was deleted. */
  onConversationDeleted(listener: EventCallback<ConversationEvent>): EventSubscription;
  /** Server conversation or message sync started. */
  onSyncServerStart(listener: EventCallback<SyncEvent>): EventSubscription;
  /** Server conversation or message sync finished. */
  onSyncServerFinish(listener: EventCallback<SyncEvent>): EventSubscription;
  /** Server conversation or message sync failed. */
  onSyncServerFailed(listener: EventCallback<SyncEvent>): EventSubscription;
  /** Server sync progress changed. */
  onSyncProgress(listener: EventCallback<ProgressEvent>): EventSubscription;
  /** One task of a sync run completed. */
  onSyncTaskCompleted(listener: EventCallback<SyncEvent>): EventSubscription;
  /** The state of a sync run changed. */
  onSyncStateChanged(listener: EventCallback<SyncEvent>): EventSubscription;
  /** Events were dropped (droppedEvents) and the scope must be read again from the source. */
  onSyncResyncNeeded(listener: EventCallback<SyncEvent>): EventSubscription;
  /** A sync run reached a readiness stage (LocalReady, ForegroundFresh, Converged or Degraded). */
  onSyncReadiness(listener: EventCallback<SyncEvent>): EventSubscription;
  /** Media upload progress changed. */
  onUploadProgress(listener: EventCallback<ProgressEvent>): EventSubscription;
  /** Media download progress changed. */
  onDownloadProgress(listener: EventCallback<ProgressEvent>): EventSubscription;
  /** A plugin delivered a realtime packet to this user's online connections (im.realtime.deliver): online only, at most once, never stored. Expired packets and payloads that are not JSON objects never arrive. Route by pluginId and packetType. */
  onPluginRealtime(listener: EventCallback<PluginRealtimeEvent>): EventSubscription;
  /** The app's plugin catalog changed (a plugin enabled, disabled or reconfigured). The SDK has already invalidated its plugin catalog; read plugin entries and configuration again. Arrives a random 0-3 s after the notice, with the notices of 3 s merged into one. */
  onPluginCatalogChanged(listener: EventCallback<PluginCatalogChangedEvent>): EventSubscription;
  /** The engine asks the host to handle consent, captureDocument, pickFile, scanCode, locateOnce, collectSealed, viewProtected, reauthenticate or openFlow. Answer with completePluginCapabilityRequest({requestId, result}) within 10 minutes. closeFlow is a notification and does not require a response. */
  onPluginCapabilityRequest(listener: EventCallback<PluginCapabilityRequestEvent>): EventSubscription;
  /** Something for an open web bundle page: post envelope (a bridge event) to the page as it is; close the page when close is set (withdrawn, suspended, disabled, replaced, evicted or signedOut). */
  onPluginBundleEvent(listener: EventCallback<PluginBundleEvent>): EventSubscription;
  /** An extension published an event on the core event stream (extension.event, e.g. source update, eventType update.state): every one whose payload is a JSON object, in the order the core published them. Filter by source and eventType; unsubscribe the returned subscription when done. */
  onExtensionEvent(listener: EventCallback<ExtensionEvent>): EventSubscription;
  /** A message arrived that belongs on the notification surface rather than in the chat timeline. */
  onNotificationReceived(listener: EventCallback<NotificationReceivedEvent>): EventSubscription;
  /** Show a system notification, or replace the one with the same collapseId, while the platform presents alerts itself (foreground outside the focused conversation, or background when live alerts are active). Title and body are rendered in the app's language; sound and vibrate say whether to play the unified alert tone or vibrate. */
  onNotificationPresent(listener: EventCallback<NotificationPresentation>): EventSubscription;
  /** Remove the notifications with these collapse ids (their conversations were read or deleted), or every notification of the app when all is true (the session ended). */
  onNotificationClear(listener: EventCallback<NotificationClearEvent>): EventSubscription;
  /** Set the app badge to count, the unread total as the conversation list counts it. Reported when the total changes, after login and when the app returns to the foreground. */
  onNotificationBadge(listener: EventCallback<NotificationBadgeEvent>): EventSubscription;
  /** The active account's notification settings are now locally available or their version changed. Reread the local settings projection. */
  onNotificationSettingsUpdated(listener: EventCallback<NotificationSettingsUpdatedEvent>): EventSubscription;
}
