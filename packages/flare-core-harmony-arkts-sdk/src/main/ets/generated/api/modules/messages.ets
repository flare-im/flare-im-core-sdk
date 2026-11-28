// GENERATED. Do not edit by hand.
import { ConnectionStatus, ConnectionSyncStateEvent, ConversationEvent, CreateTextMessageRequest, ExtensionEvent, ForwardMessagesRequest, ForwardMessagesResponse, LifecycleEvent, ListMessagesRequest, ListMessagesResponse, Message, MessageActionAvailability, MessageActionAvailabilityRequest, MessageByKeyResponse, MessageCustomEvent, MessageKey, MessageMutationEvent, MessageReadReceiptMembersRequest, MessageReceivedBatchEvent, MessageReceivedEvent, MessageSearchQuery, MessageSendAckEvent, MessageSendFailedEvent, NotificationBadgeEvent, NotificationClearEvent, NotificationPresentation, NotificationReceivedEvent, PluginBundleEvent, PluginCapabilityRequestEvent, PluginCatalogChangedEvent, PluginRealtimeEvent, PresenceChangedEvent, ProgressEvent, ReactionChangedEvent, ReadReceiptEvent, ReadSummariesChangedEvent, SendMessageRequest, SendMessageResponse, ServerClockResponse, SyncEvent, TypingAggregateEvent, TypingEvent, ViewUpdate } from '../../model';
import { EventCallback, EventSubscription, FlareImEventListener, MessageSendCallback } from '../../listener';

/** Message build, send, query and mutation. */
export interface MessagesApi {
  createTextMessage(request: CreateTextMessageRequest): Promise<Message>;
  dispatchMessage(request: Record<string, Object>): Promise<Record<string, Object>>;
  sendMessageNoOss(request: SendMessageRequest): Promise<SendMessageResponse>;
  sendMessage(request: SendMessageRequest, callback?: MessageSendCallback): Promise<SendMessageResponse>;
  listMessages(request: ListMessagesRequest): Promise<ListMessagesResponse>;
  recallMessage(request: Record<string, Object>): Promise<void>;
  editTextByMessageId(request: Record<string, Object>): Promise<void>;
  deleteMessage(request: Record<string, Object>): Promise<void>;
  deleteMessageForSelf(request: Record<string, Object>): Promise<void>;
  deleteMessageForEveryone(request: Record<string, Object>): Promise<void>;
  markMessageReadAndBurn(request: Record<string, Object>): Promise<void>;
  addReaction(request: Record<string, Object>): Promise<void>;
  removeReaction(request: Record<string, Object>): Promise<void>;
  pinMessage(request: Record<string, Object>): Promise<void>;
  unpinMessage(request: Record<string, Object>): Promise<void>;
  pinMessageById(request: Record<string, Object>): Promise<void>;
  unpinMessageById(request: Record<string, Object>): Promise<void>;
  markMessage(request: Record<string, Object>): Promise<void>;
  markMessageWithColor(request: Record<string, Object>): Promise<void>;
  unmarkMessage(request: Record<string, Object>): Promise<void>;
  markMessageById(request: Record<string, Object>): Promise<void>;
  unmarkMessageById(request: Record<string, Object>): Promise<void>;
  getMessage(request: Record<string, Object>): Promise<Message>;
  getMessageByKey(request: MessageKey): Promise<MessageByKeyResponse>;
  awaitMessageConfirmation(request: Record<string, Object>): Promise<Record<string, Object>>;
  getRawMessage(request: Record<string, Object>): Promise<Record<string, Object>>;
  searchMessages(request: MessageSearchQuery): Promise<ListMessagesResponse>;
  searchMessagesByQuery(request: MessageSearchQuery): Promise<ListMessagesResponse>;
  searchMessagesInConversation(request: MessageSearchQuery): Promise<ListMessagesResponse>;
  readReceiptMembers(request: MessageReadReceiptMembersRequest): Promise<Record<string, Object>>;
  forwardMessages(request: ForwardMessagesRequest): Promise<ForwardMessagesResponse>;
  editRichDocByMessageId(request: Record<string, Object>): Promise<void>;
  setTyping(request: Record<string, Object>): Promise<void>;
  actionAvailability(request: MessageActionAvailabilityRequest): Promise<MessageActionAvailability>;
}
