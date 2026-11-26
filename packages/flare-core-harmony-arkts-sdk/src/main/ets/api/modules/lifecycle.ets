// GENERATED. Do not edit by hand.
import { ConnectionStatus, ConversationEvent, ExtensionEvent, LifecycleEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, SetAppStateRequest, SyncEvent, TypingAggregateEvent, TypingEvent, ViewUpdate } from '../../model';

/** Platform lifecycle signals the core needs (foreground and background). */
export interface LifecycleApi {
  setAppState(request: SetAppStateRequest): Promise<void>;
}
