// GENERATED. Do not edit by hand.
import { BatchGetUserPresenceResponse, ConnectionStatus, ConversationEvent, ExtensionEvent, LifecycleEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, SyncEvent, TypingAggregateEvent, TypingEvent, UserPresence, ViewUpdate } from '../../model';

/** Presence and input state. */
export interface PresenceApi {
  getUserPresence(request: Record<string, Object>): Promise<UserPresence>;
  batchGetUserPresence(request: Record<string, Object>): Promise<BatchGetUserPresenceResponse>;
  subscribeUserPresence(request: Record<string, Object>): Promise<void>;
}
