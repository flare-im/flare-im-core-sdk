// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/BridgeContract';
import type { MessagesApi } from '../../api/modules/messages';
import type { MessageSendCallback } from '../../listener';
import type { ConfirmationRequest, CreateTextMessageRequest, ForwardMessagesRequest, ForwardMessagesResponse, ListMessagesRequest, ListMessagesResponse, Message, MessageActionAvailability, MessageActionAvailabilityRequest, MessageKey, MessageLookupResponse, MessageReadReceiptMembersRequest, MessageSearchQuery, OpenedMessage, ReadReceiptMembersPage, SendConfirmation, SendMessageRequest, SendMessageResponse } from '../../model';
import { invokeMap, invokeSendAck, invokeVoid, sdkErrorPayloadFromError } from '../codec/NativeInvoke';
import { confirmationRequestToMap, createTextMessageRequestToMap, forwardMessagesRequestToMap, forwardMessagesResponseFromJson, listMessagesRequestToMap, listMessagesResponseFromJson, messageActionAvailabilityFromJson, messageActionAvailabilityRequestToMap, messageFromJson, messageKeyToMap, messageLookupResponseFromJson, messageReadReceiptMembersRequestToMap, messageSearchQueryToMap, openedMessageFromJson, readReceiptMembersPageFromJson, sendConfirmationFromJson, sendMessageRequestToMap } from '../codec/WireCodec';

export class DefaultMessagesApi implements MessagesApi {
  constructor(private readonly bridge: NativeBridge) {}

  async createTextMessage(request: CreateTextMessageRequest): Promise<Message> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageCreateText, createTextMessageRequestToMap(request));
    return messageFromJson(raw['message'] ?? raw);
  }

  async dispatchMessage(request: Record<string, Object>): Promise<Record<string, Object>> {
    return await invokeMap(this.bridge, NativeCallMap.messageDispatch, request);
  }

  async sendMessageNoOss(request: SendMessageRequest): Promise<SendMessageResponse> {
    return await invokeSendAck(this.bridge, NativeCallMap.messageSendNoOss, sendMessageRequestToMap(request));
  }

  async sendMessage(request: SendMessageRequest, callback?: MessageSendCallback): Promise<SendMessageResponse> {
    const wireRequest = sendMessageRequestToMap(request);
    if (request.message.retentionPolicy !== undefined) {
      const message = wireRequest['message'] as Record<string, Object>;
      message['retentionPolicy'] = request.message.retentionPolicy;
    }
    try {
      const ack = await invokeSendAck(this.bridge, NativeCallMap.messageSend, wireRequest);
      callback?.onSuccess?.({ ack });
      return ack;
    } catch (error) {
      const payload = sdkErrorPayloadFromError(error as Object, "message.send");
      callback?.onFailure?.({
        clientMsgId: request.message.clientMsgId,
        reason: payload.message,
        error: payload,
      });
      throw error;
    }
  }

  async listMessages(request: ListMessagesRequest): Promise<ListMessagesResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageList, listMessagesRequestToMap(request));
    return listMessagesResponseFromJson(raw);
  }

  async recallMessage(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageRecall, request);
  }

  async editTextByMessageId(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageEditTextByMessageId, request);
  }

  async deleteMessage(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageDelete, request);
  }

  async deleteMessageForSelf(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageDeleteForSelf, request);
  }

  async deleteMessageForEveryone(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageDeleteForEveryone, request);
  }

  async markMessageReadAndBurn(request: Record<string, Object>): Promise<OpenedMessage> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageMarkReadAndBurn, request);
    return openedMessageFromJson(raw);
  }

  async addReaction(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageAddReaction, request);
  }

  async removeReaction(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageRemoveReaction, request);
  }

  async pinMessage(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messagePin, request);
  }

  async unpinMessage(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageUnpin, request);
  }

  async pinMessageById(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messagePinByMessageId, request);
  }

  async unpinMessageById(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageUnpinByMessageId, request);
  }

  async markMessage(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageMark, request);
  }

  async markMessageWithColor(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageMarkWithColor, request);
  }

  async unmarkMessage(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageUnmark, request);
  }

  async markMessageById(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageMarkByMessageId, request);
  }

  async unmarkMessageById(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageUnmarkByMessageId, request);
  }

  async getMessage(request: Record<string, Object>): Promise<MessageLookupResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageGet, request);
    return messageLookupResponseFromJson(raw);
  }

  async getMessageByKey(request: MessageKey): Promise<MessageLookupResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageGetByKey, messageKeyToMap(request));
    return messageLookupResponseFromJson(raw);
  }

  async awaitMessageConfirmation(request: ConfirmationRequest): Promise<SendConfirmation> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageAwaitConfirmation, confirmationRequestToMap(request));
    return sendConfirmationFromJson(raw);
  }

  async getRawMessage(request: Record<string, Object>): Promise<MessageLookupResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageGetRaw, request);
    return messageLookupResponseFromJson(raw);
  }

  async searchMessagesByQuery(request: MessageSearchQuery): Promise<ListMessagesResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageSearchByQuery, messageSearchQueryToMap(request));
    return listMessagesResponseFromJson(raw);
  }

  async readReceiptMembers(request: MessageReadReceiptMembersRequest): Promise<ReadReceiptMembersPage> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageReadReceiptMembers, messageReadReceiptMembersRequestToMap(request));
    return readReceiptMembersPageFromJson(raw);
  }

  async forwardMessages(request: ForwardMessagesRequest): Promise<ForwardMessagesResponse> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageForward, forwardMessagesRequestToMap(request));
    return forwardMessagesResponseFromJson(raw);
  }

  async editRichDocByMessageId(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageEditRichDocByMessageId, request);
  }

  async setTyping(request: Record<string, Object>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.messageTyping, request);
  }

  async actionAvailability(request: MessageActionAvailabilityRequest): Promise<MessageActionAvailability> {
    const raw = await invokeMap(this.bridge, NativeCallMap.messageActionAvailability, messageActionAvailabilityRequestToMap(request));
    return messageActionAvailabilityFromJson(raw);
  }
}
