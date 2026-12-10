package flare_core_harmony_cangjie_sdk.api.modules

import flare_core_harmony_cangjie_sdk.model.*

// GENERATED. Do not edit by hand.
// Capability discovery and optional plugin dispatch through capability dispatch ops.
public interface CapabilitiesApi {
    func preparePluginCommand(request: PluginCommandRequest): String
    func pendingPluginCommand(request: PluginCommandRequest): String
    func reconcilePluginCommand(request: PluginCommandRequest): String
    func submitPluginCommand(request: PluginCommandRequest): String
    func acknowledgePluginCommand(request: PluginCommandRequest): String
    func invokePluginAction(request: PluginUiEvaluationRequest): String
    func presentPluginMessage(request: PluginUiEvaluationRequest): String
    func pluginUiAction(request: PluginUiEvaluationRequest): String
    func resolvePluginMessage(request: PluginUiEvaluationRequest): String
    func pluginUiCatalog(requestJson: String): String
    func pluginComposerActions(request: PluginUiEvaluationRequest): String
    func pluginDetail(request: PluginUiEvaluationRequest): String
    func pluginPage(request: PluginUiEvaluationRequest): String
    func pluginFileUpload(request: PluginUiEvaluationRequest): String
    func pluginCapabilityInvoke(request: PluginUiEvaluationRequest): String
    func pluginCapabilityConsents(request: PluginUiEvaluationRequest): String
    func revokePluginCapabilityConsent(request: PluginUiEvaluationRequest): String
    func pluginBundleOpen(request: PluginUiEvaluationRequest): String
    func pluginBundleBridge(request: PluginUiEvaluationRequest): String
    func pluginBundleHostResult(request: PluginUiEvaluationRequest): String
    func pluginBundleHostEvent(request: PluginUiEvaluationRequest): String
    func pluginBundleClose(request: PluginUiEvaluationRequest): String
    func pluginBundlePrefetch(request: PluginUiEvaluationRequest): String
    func pluginFileSessionOpen(request: PluginUiEvaluationRequest): String
    func pluginFileAction(request: PluginUiEvaluationRequest): String
    func pluginFilePicked(request: PluginUiEvaluationRequest): String
    func pluginFileSend(request: PluginUiEvaluationRequest): String
    func pluginFileSessionClose(request: PluginUiEvaluationRequest): String
    func pluginBundleOpenRequest(request: PluginUiEvaluationRequest): String
    func pluginBundleFellBack(request: PluginUiEvaluationRequest): String
    func pluginBundlePrefetchWhenIdle(request: PluginUiEvaluationRequest): String
    func pluginCapabilityRequests(request: PluginUiEvaluationRequest): String
    func completePluginCapabilityRequest(request: PluginCapabilityCompletion): Unit
    func readPluginProtectedFile(request: PluginProtectedFileReadRequest): PluginProtectedFile
    func pluginAccountEntries(request: PluginUiEvaluationRequest): String
    func pluginScanHandlers(request: PluginUiEvaluationRequest): String
    func invalidatePluginCatalog(requestJson: String): Unit
    func setPluginHostProfile(request: PluginHostProfile): Unit
    func listCapabilities(requestJson: String): String
    func dispatchCapability(requestJson: String): String
}
