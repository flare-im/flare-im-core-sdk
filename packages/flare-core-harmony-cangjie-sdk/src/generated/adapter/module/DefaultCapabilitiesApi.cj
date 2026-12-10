package flare_core_harmony_cangjie_sdk.adapter

import flare_core_harmony_cangjie_sdk.contract.*
import flare_core_harmony_cangjie_sdk.api.modules.*
import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
public class DefaultCapabilitiesApi <: CapabilitiesApi {
    private let bridge: NativeBridge

    public init(bridge: NativeBridge) {
        this.bridge = bridge
    }

    public func preparePluginCommand(request: PluginCommandRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPreparePluginCommand, requestJson: wireEncodeRequest(pluginCommandRequestToJson(request)))
    }

    public func pendingPluginCommand(request: PluginCommandRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPendingPluginCommand, requestJson: wireEncodeRequest(pluginCommandRequestToJson(request)))
    }

    public func reconcilePluginCommand(request: PluginCommandRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityReconcilePluginCommand, requestJson: wireEncodeRequest(pluginCommandRequestToJson(request)))
    }

    public func submitPluginCommand(request: PluginCommandRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilitySubmitPluginCommand, requestJson: wireEncodeRequest(pluginCommandRequestToJson(request)))
    }

    public func acknowledgePluginCommand(request: PluginCommandRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityAcknowledgePluginCommand, requestJson: wireEncodeRequest(pluginCommandRequestToJson(request)))
    }

    public func invokePluginAction(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginUiInvoke, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func presentPluginMessage(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginUiPresent, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginUiAction(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginUiAction, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func resolvePluginMessage(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginUiResolve, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginUiCatalog(requestJson: String): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginUiCatalog, requestJson: wireEncodeRequest(requestJson))
    }

    public func pluginComposerActions(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginComposerActions, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginDetail(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginDetail, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginPage(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginPage, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginFileUpload(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginFileUpload, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginCapabilityInvoke(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginCapabilityInvoke, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginCapabilityConsents(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginCapabilityConsents, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func revokePluginCapabilityConsent(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginCapabilityConsentRevoke, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginBundleOpen(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginBundleOpen, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginBundleBridge(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginBundleBridge, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginBundleHostResult(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginBundleHostResult, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginBundleHostEvent(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginBundleHostEvent, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginBundleClose(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginBundleClose, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginBundlePrefetch(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginBundlePrefetch, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginFileSessionOpen(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginFileSessionOpen, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginFileAction(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginFileAction, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginFilePicked(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginFilePicked, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginFileSend(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginFileSend, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginFileSessionClose(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginFileSessionClose, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginBundleOpenRequest(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginBundleOpenRequest, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginBundleFellBack(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginBundleFellBack, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginBundlePrefetchWhenIdle(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginBundlePrefetchWhenIdle, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginCapabilityRequests(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginCapabilityRequests, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func completePluginCapabilityRequest(request: PluginCapabilityCompletion): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.pluginCapabilityComplete, requestJson: wireEncodeRequest(pluginCapabilityCompletionToJson(request)))
    }

    public func readPluginProtectedFile(request: PluginProtectedFileReadRequest): PluginProtectedFile {
        let raw = bridge.invoke(descriptor: NativeCallMap.pluginProtectedFileRead, requestJson: wireEncodeRequest(pluginProtectedFileReadRequestToJson(request)))
        return pluginProtectedFileFromJson(raw)
    }

    public func pluginAccountEntries(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginAccountEntries, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func pluginScanHandlers(request: PluginUiEvaluationRequest): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityPluginScanHandlers, requestJson: wireEncodeRequest(pluginUiEvaluationRequestToJson(request)))
    }

    public func invalidatePluginCatalog(requestJson: String): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.capabilityPluginCatalogInvalidate, requestJson: wireEncodeRequest(requestJson))
    }

    public func setPluginHostProfile(request: PluginHostProfile): Unit {
        let _ignored = bridge.invoke(descriptor: NativeCallMap.pluginSetHostProfile, requestJson: wireEncodeRequest(pluginHostProfileToJson(request)))
    }

    public func listCapabilities(requestJson: String): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityList, requestJson: wireEncodeRequest(requestJson))
    }

    public func dispatchCapability(requestJson: String): String {
        return bridge.invoke(descriptor: NativeCallMap.capabilityDispatch, requestJson: wireEncodeRequest(requestJson))
    }
}
