// GENERATED. Do not edit by hand.
import { NativeBridge, NativeCallMap } from '../../contract/bridge_contract';
import type { CapabilitiesApi } from '../../api/modules/capabilities';
import { PluginCapabilityCompletion, PluginCommandRequest, PluginHostProfile, PluginProtectedFile, PluginProtectedFileReadRequest, PluginUiEvaluationRequest } from '../../model';
import { invokeBool, invokeConversation, invokeConversationTimelineSnapshot, invokeHomeTimelineSnapshot, invokeList, invokeListConversations, invokeListMessages, invokeMap, invokeMessage, invokeSendAck, invokeVoid, sdkErrorPayloadFromError, withoutNullFields } from '../codec/nativeInvoke';
import { conversationFromJson, listConversationsResponseFromJson, listMessagesResponseFromJson, listOfMaps, messageFromJson, pluginCapabilityCompletionToMap, pluginCommandRequestToMap, pluginHostProfileToMap, pluginProtectedFileReadRequestToMap, pluginUiEvaluationRequestToMap, sendAckFromJson, sendMessageRequestToMap } from '../codec/wireCodec';

export class DefaultCapabilitiesApi implements CapabilitiesApi {
  constructor(private readonly bridge: NativeBridge) {}

  async preparePluginCommand(request: PluginCommandRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPreparePluginCommand, pluginCommandRequestToMap(request));
  }

  async pendingPluginCommand(request: PluginCommandRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPendingPluginCommand, pluginCommandRequestToMap(request));
  }

  async reconcilePluginCommand(request: PluginCommandRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityReconcilePluginCommand, pluginCommandRequestToMap(request));
  }

  async submitPluginCommand(request: PluginCommandRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilitySubmitPluginCommand, pluginCommandRequestToMap(request));
  }

  async acknowledgePluginCommand(request: PluginCommandRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityAcknowledgePluginCommand, pluginCommandRequestToMap(request));
  }

  async invokePluginAction(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginUiInvoke, pluginUiEvaluationRequestToMap(request));
  }

  async presentPluginMessage(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginUiPresent, pluginUiEvaluationRequestToMap(request));
  }

  async pluginUiAction(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginUiAction, pluginUiEvaluationRequestToMap(request));
  }

  async resolvePluginMessage(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginUiResolve, pluginUiEvaluationRequestToMap(request));
  }

  async pluginUiCatalog(request: Record<string, unknown>): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginUiCatalog, request);
  }

  async pluginComposerActions(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginComposerActions, pluginUiEvaluationRequestToMap(request));
  }

  async pluginDetail(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginDetail, pluginUiEvaluationRequestToMap(request));
  }

  async pluginPage(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginPage, pluginUiEvaluationRequestToMap(request));
  }

  async pluginFileUpload(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginFileUpload, pluginUiEvaluationRequestToMap(request));
  }

  async pluginCapabilityInvoke(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginCapabilityInvoke, pluginUiEvaluationRequestToMap(request));
  }

  async pluginCapabilityConsents(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginCapabilityConsents, pluginUiEvaluationRequestToMap(request));
  }

  async revokePluginCapabilityConsent(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginCapabilityConsentRevoke, pluginUiEvaluationRequestToMap(request));
  }

  async pluginBundleOpen(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginBundleOpen, pluginUiEvaluationRequestToMap(request));
  }

  async pluginBundleBridge(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginBundleBridge, pluginUiEvaluationRequestToMap(request));
  }

  async pluginBundleHostResult(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginBundleHostResult, pluginUiEvaluationRequestToMap(request));
  }

  async pluginBundleHostEvent(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginBundleHostEvent, pluginUiEvaluationRequestToMap(request));
  }

  async pluginBundleClose(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginBundleClose, pluginUiEvaluationRequestToMap(request));
  }

  async pluginBundlePrefetch(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginBundlePrefetch, pluginUiEvaluationRequestToMap(request));
  }

  async pluginFileSessionOpen(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginFileSessionOpen, pluginUiEvaluationRequestToMap(request));
  }

  async pluginFileAction(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginFileAction, pluginUiEvaluationRequestToMap(request));
  }

  async pluginFilePicked(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginFilePicked, pluginUiEvaluationRequestToMap(request));
  }

  async pluginFileSend(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginFileSend, pluginUiEvaluationRequestToMap(request));
  }

  async pluginFileSessionClose(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginFileSessionClose, pluginUiEvaluationRequestToMap(request));
  }

  async pluginBundleOpenRequest(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginBundleOpenRequest, pluginUiEvaluationRequestToMap(request));
  }

  async pluginBundleFellBack(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginBundleFellBack, pluginUiEvaluationRequestToMap(request));
  }

  async pluginBundlePrefetchWhenIdle(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginBundlePrefetchWhenIdle, pluginUiEvaluationRequestToMap(request));
  }

  async pluginCapabilityRequests(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginCapabilityRequests, pluginUiEvaluationRequestToMap(request));
  }

  async completePluginCapabilityRequest(request: PluginCapabilityCompletion): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.pluginCapabilityComplete, pluginCapabilityCompletionToMap(request));
  }

  async readPluginProtectedFile(request: PluginProtectedFileReadRequest): Promise<PluginProtectedFile> {
    return await invokeMap(this.bridge, NativeCallMap.pluginProtectedFileRead, pluginProtectedFileReadRequestToMap(request)) as unknown as PluginProtectedFile;
  }

  async pluginAccountEntries(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginAccountEntries, pluginUiEvaluationRequestToMap(request));
  }

  async pluginScanHandlers(request: PluginUiEvaluationRequest): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityPluginScanHandlers, pluginUiEvaluationRequestToMap(request));
  }

  async invalidatePluginCatalog(request: Record<string, unknown>): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.capabilityPluginCatalogInvalidate, request);
  }

  async setPluginHostProfile(request: PluginHostProfile): Promise<void> {
    await invokeVoid(this.bridge, NativeCallMap.pluginSetHostProfile, pluginHostProfileToMap(request));
  }

  async listCapabilities(request: Record<string, unknown>): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityList, request);
  }

  async dispatchCapability(request: Record<string, unknown>): Promise<Record<string, unknown>> {
    return await invokeMap(this.bridge, NativeCallMap.capabilityDispatch, request);
  }
}
