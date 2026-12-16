// GENERATED. Do not edit by hand.
import { CloseViewRequest, CloseViewResponse, ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, ExtensionEvent, LifecycleEvent, LoadNewerTimelineViewRequest, LoadOlderTimelineViewRequest, MessageCustomEvent, MessageMutationEvent, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, NotificationSettingsUpdatedEvent, OpenConversationListViewRequest, OpenTimelineViewRequest, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PrefetchGalleryRequest, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, ServerClockResponse, SyncEvent, TimelineViewPageResponse, TimelineViewRequest, TypingAggregateEvent, TypingEvent, ViewOpenResponse, ViewUpdate } from '../../model';

/** Core observable message/conversation views. */
export interface ViewsApi {
  openTimeline(request: OpenTimelineViewRequest): Promise<ViewOpenResponse>;
  loadOlderTimeline(request: LoadOlderTimelineViewRequest): Promise<TimelineViewPageResponse>;
  loadNewerTimeline(request: LoadNewerTimelineViewRequest): Promise<TimelineViewPageResponse>;
  jumpToLatestTimeline(request: TimelineViewRequest): Promise<TimelineViewPageResponse>;
  timelineSnapshot(request: TimelineViewRequest): Promise<ViewOpenResponse>;
  prefetchGallery(request: PrefetchGalleryRequest): Promise<void>;
  openConversationList(request: OpenConversationListViewRequest): Promise<ViewOpenResponse>;
  close(request: CloseViewRequest): Promise<CloseViewResponse>;
}
