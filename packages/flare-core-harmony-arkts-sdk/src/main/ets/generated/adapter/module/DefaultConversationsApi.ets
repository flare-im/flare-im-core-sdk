// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/BridgeContract';
import type { ConversationsApi } from '../../api/modules/conversations';
import type { BootstrapHomeTimelineRequest, Conversation, ConversationListQuery, ConversationLookupResponse, ConversationMemberRequest, ConversationMemberResponse, ConversationTimelineSnapshot, ConversationTotalUnreadResponse, HomeTimelineSnapshot, ListConversationsResponse, OpenConversationTimelineRequest, UpdateConversationDraftRequest } from '../../model';
import { invokeConversation, invokeMap, invokeVoid } from '../codec/NativeInvoke';
import { bootstrapHomeTimelineRequestToMap, conversationListQueryToMap, conversationLookupResponseFromJson, conversationMemberRequestToMap, conversationMemberResponseFromJson, listConversationsResponseFromJson, openConversationTimelineRequestToMap, updateConversationDraftRequestToMap } from '../codec/WireCodec';

export class DefaultConversationsApi implements ConversationsApi {
  constructor(private readonly bridge: NativeBridge) {}

  async listConversations(): Promise<ListConversationsResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.conversationList);
    return listConversationsResponseFromJson(raw);
  }

  async listConversationsByQuery(request: ConversationListQuery): Promise<ListConversationsResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.conversationListByQuery, conversationListQueryToMap(request));
    return listConversationsResponseFromJson(raw);
  }

  async listConversationsIncludingArchived(): Promise<ListConversationsResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.conversationListIncludingArchived);
    return listConversationsResponseFromJson(raw);
  }

  async getConversation(request: Record<string, Object>): Promise<ConversationLookupResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.conversationGet, request);
    return conversationLookupResponseFromJson(raw);
  }

  async getConversationMember(request: ConversationMemberRequest): Promise<ConversationMemberResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.conversationMember, conversationMemberRequestToMap(request));
    return conversationMemberResponseFromJson(raw);
  }

  async getOrCreateConversation(request: Record<string, Object>): Promise<Conversation> {
    return await invokeConversation(this.bridge, NativeCallMap.conversationGetOrCreate, request);
  }

  async getOrCreateGroupConversationByUserIds(request: Record<string, Object>): Promise<Conversation> {
    return await invokeConversation(this.bridge, NativeCallMap.conversationGetOrCreateGroupByUserIds, request);
  }

  async getMultipleConversations(request: Record<string, Object>): Promise<ListConversationsResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.conversationGetMultiple, request);
    return listConversationsResponseFromJson(raw);
  }

  async listConversationsPaginated(request: Record<string, Object>): Promise<ListConversationsResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.conversationListPaginated, request);
    return listConversationsResponseFromJson(raw);
  }

  async listRawConversations(): Promise<ListConversationsResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.conversationListRaw);
    return listConversationsResponseFromJson(raw);
  }

  async getTotalUnread(): Promise<ConversationTotalUnreadResponse> {
    return await this.bridge.invoke<ConversationTotalUnreadResponse>(NativeCallMap.conversationTotalUnread);
  }

  async bootstrapHomeTimeline(request: BootstrapHomeTimelineRequest): Promise<HomeTimelineSnapshot> {
    return await this.bridge.invoke<HomeTimelineSnapshot>(NativeCallMap.conversationBootstrapHome, bootstrapHomeTimelineRequestToMap(request));
  }

  async openConversationTimeline(request: OpenConversationTimelineRequest): Promise<ConversationTimelineSnapshot> {
    return await this.bridge.invoke<ConversationTimelineSnapshot>(NativeCallMap.conversationOpenTimeline, openConversationTimelineRequestToMap(request));
  }

  async markConversationRead(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationMarkRead, request);
  }

  async setConversationPinned(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationSetPinned, request);
  }

  async setConversationMuted(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationSetMuted, request);
  }

  async setConversationNotifyAll(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationSetNotifyAll, request);
  }

  async setConversationArchived(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationSetArchived, request);
  }

  async markConversationUnread(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationMarkUnread, request);
  }

  async deleteConversation(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationDelete, request);
  }

  async updateConversationDraft(request: UpdateConversationDraftRequest): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationUpdateDraft, updateConversationDraftRequestToMap(request));
  }

  async clearLocalChatHistory(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationClearLocalChatHistory, request);
  }

  async clearChatHistoryForSelf(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.conversationClearChatHistoryForSelf, request);
  }
}
