// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/bridge_contract';
import type { MessageBuilderApi } from '../../api/modules/message_builder';
import { ListMessageBuildCatalogResponse, Message, BuildAudioMessageRequest, BuildCardMessageRequest, BuildCustomMessageRequest, BuildEmojiMessageRequest, BuildFileMessageRequest, BuildForwardMessageRequest, BuildImageGroupMessageRequest, BuildImageMessageRequest, BuildLinkCardMessageRequest, BuildLocationMessageRequest, BuildNotificationMessageRequest, BuildPlaceholderMessageRequest, BuildQuoteMessageRequest, BuildRichDocMessageRequest, BuildStickerMessageRequest, BuildSystemMessageRequest, BuildTextMessageRequest, BuildThreadReplyMessageRequest, BuildTypedMessageRequest, BuildVideoMessageRequest, BuildWithContentMessageRequest, NormalizeRichDocFromDocJsonRequest, NormalizeRichDocFromHtmlRequest, NormalizeRichDocFromMarkdownRequest, RichDocV2Normalized } from '../../model';
import { MESSAGE_BUILD_CATALOG } from '../catalog/messageBuildCatalog';
import { invokeMap, invokeMessage } from '../codec/nativeInvoke';
import { buildAudioMessageRequestToMap, buildCardMessageRequestToMap, buildCustomMessageRequestToMap, buildEmojiMessageRequestToMap, buildFileMessageRequestToMap, buildForwardMessageRequestToMap, buildImageGroupMessageRequestToMap, buildImageMessageRequestToMap, buildLinkCardMessageRequestToMap, buildLocationMessageRequestToMap, buildNotificationMessageRequestToMap, buildPlaceholderMessageRequestToMap, buildQuoteMessageRequestToMap, buildRichDocMessageRequestToMap, buildStickerMessageRequestToMap, buildSystemMessageRequestToMap, buildTextMessageRequestToMap, buildThreadReplyMessageRequestToMap, buildTypedMessageRequestToMap, buildVideoMessageRequestToMap, buildWithContentMessageRequestToMap, normalizeRichDocFromDocJsonRequestToMap, normalizeRichDocFromHtmlRequestToMap, normalizeRichDocFromMarkdownRequestToMap, richDocV2NormalizedFromJson } from '../codec/wireCodec';

export class DefaultMessageBuilderApi implements MessageBuilderApi {
  constructor(private readonly bridge: NativeBridge) {}

  private async dispatchBuildMap(request: Record<string, unknown>): Promise<Message> {
    return await invokeMessage(this.bridge, NativeCallMap.messageBuilderDispatch, request);
  }

  async listSupportedBuildOperations(): Promise<ListMessageBuildCatalogResponse> {
    return { entries: MESSAGE_BUILD_CATALOG };
  }

  async normalizeRichDocFromMarkdown(request: NormalizeRichDocFromMarkdownRequest): Promise<RichDocV2Normalized> {
    const raw = await invokeMap(this.bridge, NativeCallMap.richDocV2NormalizeFromMarkdown, normalizeRichDocFromMarkdownRequestToMap(request));
    return richDocV2NormalizedFromJson(raw);
  }

  async normalizeRichDocFromHtml(request: NormalizeRichDocFromHtmlRequest): Promise<RichDocV2Normalized> {
    const raw = await invokeMap(this.bridge, NativeCallMap.richDocV2NormalizeFromHtml, normalizeRichDocFromHtmlRequestToMap(request));
    return richDocV2NormalizedFromJson(raw);
  }

  async normalizeRichDocFromDocJson(request: NormalizeRichDocFromDocJsonRequest): Promise<RichDocV2Normalized> {
    const raw = await invokeMap(this.bridge, NativeCallMap.richDocV2NormalizeFromDocJson, normalizeRichDocFromDocJsonRequestToMap(request));
    return richDocV2NormalizedFromJson(raw);
  }

  async buildAudio(request: BuildAudioMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_audio", ...buildAudioMessageRequestToMap(request) });
  }

  async buildCard(request: BuildCardMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_card", ...buildCardMessageRequestToMap(request) });
  }

  async buildCustom(request: BuildCustomMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_custom", ...buildCustomMessageRequestToMap(request) });
  }

  async buildEmoji(request: BuildEmojiMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_emoji", ...buildEmojiMessageRequestToMap(request) });
  }

  async buildFile(request: BuildFileMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_file", ...buildFileMessageRequestToMap(request) });
  }

  async buildForward(request: BuildForwardMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_forward", ...buildForwardMessageRequestToMap(request) });
  }

  async buildImage(request: BuildImageMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_image", ...buildImageMessageRequestToMap(request) });
  }

  async buildImageGroup(request: BuildImageGroupMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_image_group", ...buildImageGroupMessageRequestToMap(request) });
  }

  async buildLinkCard(request: BuildLinkCardMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_link_card", ...buildLinkCardMessageRequestToMap(request) });
  }

  async buildLocation(request: BuildLocationMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_location", ...buildLocationMessageRequestToMap(request) });
  }

  async buildNotification(request: BuildNotificationMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_notification", ...buildNotificationMessageRequestToMap(request) });
  }

  async buildPlaceholder(request: BuildPlaceholderMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_placeholder", ...buildPlaceholderMessageRequestToMap(request) });
  }

  async buildQuote(request: BuildQuoteMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_quote", ...buildQuoteMessageRequestToMap(request) });
  }

  async buildRichDoc(request: BuildRichDocMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_rich_doc", ...buildRichDocMessageRequestToMap(request) });
  }

  async buildSticker(request: BuildStickerMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_sticker", ...buildStickerMessageRequestToMap(request) });
  }

  async buildSystem(request: BuildSystemMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_system", ...buildSystemMessageRequestToMap(request) });
  }

  async buildText(request: BuildTextMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_text", ...buildTextMessageRequestToMap(request) });
  }

  async buildThreadReply(request: BuildThreadReplyMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_thread_reply", ...buildThreadReplyMessageRequestToMap(request) });
  }

  async buildVideo(request: BuildVideoMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_video", ...buildVideoMessageRequestToMap(request) });
  }

  async buildWithContent(request: BuildWithContentMessageRequest): Promise<Message> {
    return this.dispatchBuildMap({ op: "create_with_content", ...buildWithContentMessageRequestToMap(request) });
  }
}
