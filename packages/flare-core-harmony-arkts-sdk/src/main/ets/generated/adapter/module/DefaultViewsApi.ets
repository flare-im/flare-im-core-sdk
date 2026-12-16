// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/BridgeContract';
import type { ViewsApi } from '../../api/modules/views';
import type { CloseViewRequest, CloseViewResponse, LoadNewerTimelineViewRequest, LoadOlderTimelineViewRequest, OpenConversationListViewRequest, OpenTimelineViewRequest, PrefetchGalleryRequest, TimelineViewPageResponse, TimelineViewRequest, ViewOpenResponse } from '../../model';
import { invokeMap, invokeVoid } from '../codec/NativeInvoke';
import { closeViewRequestToMap, closeViewResponseFromJson, loadNewerTimelineViewRequestToMap, loadOlderTimelineViewRequestToMap, openConversationListViewRequestToMap, openTimelineViewRequestToMap, prefetchGalleryRequestToMap, timelineViewPageResponseFromJson, timelineViewRequestToMap, viewOpenResponseFromJson } from '../codec/WireCodec';

export class DefaultViewsApi implements ViewsApi {
  constructor(private readonly bridge: NativeBridge) {}

  async openTimeline(request: OpenTimelineViewRequest): Promise<ViewOpenResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.viewTimelineOpen, openTimelineViewRequestToMap(request));
    return viewOpenResponseFromJson(raw);
  }

  async loadOlderTimeline(request: LoadOlderTimelineViewRequest): Promise<TimelineViewPageResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.viewTimelineLoadOlder, loadOlderTimelineViewRequestToMap(request));
    return timelineViewPageResponseFromJson(raw);
  }

  async loadNewerTimeline(request: LoadNewerTimelineViewRequest): Promise<TimelineViewPageResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.viewTimelineLoadNewer, loadNewerTimelineViewRequestToMap(request));
    return timelineViewPageResponseFromJson(raw);
  }

  async jumpToLatestTimeline(request: TimelineViewRequest): Promise<TimelineViewPageResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.viewTimelineJumpToLatest, timelineViewRequestToMap(request));
    return timelineViewPageResponseFromJson(raw);
  }

  async timelineSnapshot(request: TimelineViewRequest): Promise<ViewOpenResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.viewTimelineSnapshot, timelineViewRequestToMap(request));
    return viewOpenResponseFromJson(raw);
  }

  async prefetchGallery(request: PrefetchGalleryRequest): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.viewTimelinePrefetchGallery, prefetchGalleryRequestToMap(request));
  }

  async openConversationList(request: OpenConversationListViewRequest): Promise<ViewOpenResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.viewConversationListOpen, openConversationListViewRequestToMap(request));
    return viewOpenResponseFromJson(raw);
  }

  async close(request: CloseViewRequest): Promise<CloseViewResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.viewClose, closeViewRequestToMap(request));
    return closeViewResponseFromJson(raw);
  }
}
