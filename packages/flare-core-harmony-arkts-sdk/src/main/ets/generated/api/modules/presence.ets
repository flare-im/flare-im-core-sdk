// GENERATED. Do not edit by hand.
import { BatchGetUserPresenceResponse, ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, ExtensionEvent, LifecycleEvent, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, NotificationSettingsUpdatedEvent, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, ServerClockResponse, SyncEvent, TypingAggregateEvent, TypingEvent, UserPresence, ViewUpdate } from '../../model';

/** Presence and input state. */
export interface PresenceApi {
  getUserPresence(request: Record<string, Object>): Promise<UserPresence>;
  batchGetUserPresence(request: Record<string, Object>): Promise<BatchGetUserPresenceResponse>;
  subscribeUserPresence(request: Record<string, Object>): Promise<void>;
}
