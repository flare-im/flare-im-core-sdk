import Foundation

/// GENERATED. Do not edit by hand.
public final class DefaultCapabilitiesApi: CapabilitiesApiProtocol {
    private let bridge: any NativeBridgeProtocol

    public init(bridge: any NativeBridgeProtocol) {
        self.bridge = bridge
    }

    public func preparePluginCommand(_ request: PluginCommandRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPreparePluginCommand, request: pluginCommandRequestToMap(request))
    }

    public func pendingPluginCommand(_ request: PluginCommandRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPendingPluginCommand, request: pluginCommandRequestToMap(request))
    }

    public func reconcilePluginCommand(_ request: PluginCommandRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityReconcilePluginCommand, request: pluginCommandRequestToMap(request))
    }

    public func submitPluginCommand(_ request: PluginCommandRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilitySubmitPluginCommand, request: pluginCommandRequestToMap(request))
    }

    public func acknowledgePluginCommand(_ request: PluginCommandRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityAcknowledgePluginCommand, request: pluginCommandRequestToMap(request))
    }

    public func invokePluginAction(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginUiInvoke, request: pluginUiEvaluationRequestToMap(request))
    }

    public func presentPluginMessage(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginUiPresent, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginUiAction(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginUiAction, request: pluginUiEvaluationRequestToMap(request))
    }

    public func resolvePluginMessage(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginUiResolve, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginUiCatalog(_ request: [String: AnySendable]) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginUiCatalog, request: unwrapRequest(AnySendable(request)))
    }

    public func pluginComposerActions(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginComposerActions, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginDetail(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginDetail, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginPage(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginPage, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginFileUpload(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginFileUpload, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginCapabilityInvoke(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginCapabilityInvoke, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginCapabilityConsents(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginCapabilityConsents, request: pluginUiEvaluationRequestToMap(request))
    }

    public func revokePluginCapabilityConsent(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginCapabilityConsentRevoke, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginBundleOpen(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginBundleOpen, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginBundleBridge(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginBundleBridge, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginBundleHostResult(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginBundleHostResult, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginBundleHostEvent(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginBundleHostEvent, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginBundleClose(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginBundleClose, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginBundlePrefetch(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginBundlePrefetch, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginFileSessionOpen(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginFileSessionOpen, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginFileAction(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginFileAction, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginFilePicked(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginFilePicked, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginFileSend(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginFileSend, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginFileSessionClose(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginFileSessionClose, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginBundleOpenRequest(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginBundleOpenRequest, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginBundleFellBack(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginBundleFellBack, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginBundlePrefetchWhenIdle(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginBundlePrefetchWhenIdle, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginCapabilityRequests(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginCapabilityRequests, request: pluginUiEvaluationRequestToMap(request))
    }

    public func completePluginCapabilityRequest(_ request: PluginCapabilityCompletion) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.pluginCapabilityComplete, request: AnySendable(pluginCapabilityCompletionToMap(request)))
    }

    public func readPluginProtectedFile(_ request: PluginProtectedFileReadRequest) async throws -> PluginProtectedFile {
        let raw = try await invokeMap(bridge, descriptor: NativeCallMap.pluginProtectedFileRead, request: pluginProtectedFileReadRequestToMap(request))
        return try pluginProtectedFileFromJson(raw)
    }

    public func pluginAccountEntries(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginAccountEntries, request: pluginUiEvaluationRequestToMap(request))
    }

    public func pluginScanHandlers(_ request: PluginUiEvaluationRequest) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityPluginScanHandlers, request: pluginUiEvaluationRequestToMap(request))
    }

    public func invalidatePluginCatalog(_ request: [String: AnySendable]) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.capabilityPluginCatalogInvalidate, request: AnySendable(request))
    }

    public func setPluginHostProfile(_ request: PluginHostProfile) async throws -> Void {
        try await invokeVoid(bridge, descriptor: NativeCallMap.pluginSetHostProfile, request: AnySendable(pluginHostProfileToMap(request)))
    }

    public func listCapabilities(_ request: [String: AnySendable]) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityList, request: unwrapRequest(AnySendable(request)))
    }

    public func dispatchCapability(_ request: [String: AnySendable]) async throws -> [String: AnySendable] {
        return try await invokeMap(bridge, descriptor: NativeCallMap.capabilityDispatch, request: unwrapRequest(AnySendable(request)))
    }
}
