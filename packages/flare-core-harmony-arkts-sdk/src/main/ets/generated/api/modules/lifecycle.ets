// GENERATED. Do not edit by hand.
import { ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, ExtensionEvent, LifecycleEvent, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, NotificationSettingsUpdatedEvent, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReachFacts, ReachPlan, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, ServerClockResponse, SetAppStateRequest, SyncEvent, TypingAggregateEvent, TypingEvent, ViewUpdate, WakeRequest, WakeResult } from '../../model';

/** Platform lifecycle signals the core needs (foreground and background, background wakes, background reach). */
export interface LifecycleApi {
  setAppState(request: SetAppStateRequest): Promise<void>;
  wake(request: WakeRequest): Promise<WakeResult>;
  reportReachFacts(request: ReachFacts): Promise<ReachPlan>;
}
