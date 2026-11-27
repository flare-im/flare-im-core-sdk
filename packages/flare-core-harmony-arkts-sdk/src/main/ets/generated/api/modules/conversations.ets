// GENERATED. Do not edit by hand.
import { BootstrapHomeTimelineRequest, ConnectionStatus, ConnectionSyncStateEvent, Conversation, ConversationEvent, ConversationListQuery, ConversationTimelineSnapshot, ConversationTotalUnreadResponse, ExtensionEvent, HomeTimelineSnapshot, LifecycleEvent, ListConversationsResponse, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, OpenConversationTimelineRequest, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, ServerClockResponse, SyncEvent, TypingAggregateEvent, TypingEvent, UpdateConversationDraftRequest, ViewUpdate } from '../../model';

/** Conversation query and local conversation state. */
export interface ConversationsApi {
  listConversations(): Promise<ListConversationsResponse>;
  listConversationsByQuery(request: ConversationListQuery): Promise<ListConversationsResponse>;
  listConversationsIncludingArchived(): Promise<ListConversationsResponse>;
  getConversation(request: Record<string, Object>): Promise<Conversation>;
  getConversationMember(request: Record<string, Object>): Promise<Record<string, Object>>;
  getOneConversation(request: Record<string, Object>): Promise<Conversation>;
  getGroupConversationByUserIds(request: Record<string, Object>): Promise<Conversation>;
  getMultipleConversations(request: Record<string, Object>): Promise<ListConversationsResponse>;
  listConversationsPaginated(request: Record<string, Object>): Promise<ListConversationsResponse>;
  listRawConversations(): Promise<ListConversationsResponse>;
  getTotalUnread(): Promise<ConversationTotalUnreadResponse>;
  bootstrapHomeTimeline(request: BootstrapHomeTimelineRequest): Promise<HomeTimelineSnapshot>;
  openConversationTimeline(request: OpenConversationTimelineRequest): Promise<ConversationTimelineSnapshot>;
  markConversationRead(request: Record<string, Object>): Promise<void>;
  setConversationPinned(request: Record<string, Object>): Promise<void>;
  setConversationMuted(request: Record<string, Object>): Promise<void>;
  setConversationNotifyAll(request: Record<string, Object>): Promise<void>;
  setConversationArchived(request: Record<string, Object>): Promise<void>;
  markConversationUnread(request: Record<string, Object>): Promise<void>;
  deleteConversation(request: Record<string, Object>): Promise<void>;
  updateConversationDraft(request: UpdateConversationDraftRequest): Promise<void>;
  clearLocalChatHistory(request: Record<string, Object>): Promise<void>;
  clearChatHistoryForSelf(request: Record<string, Object>): Promise<void>;
}
