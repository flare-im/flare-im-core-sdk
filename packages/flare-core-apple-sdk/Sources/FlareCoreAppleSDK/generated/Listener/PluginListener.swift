import Foundation

/// GENERATED. Do not edit by hand.
/// Plugin listener callbacks.
public protocol PluginEventListener: AnyObject {
    /// A plugin delivered a realtime packet to this user's online connections (im.realtime.deliver): online only, at most once, never stored. Expired packets and payloads that are not JSON objects never arrive. Route by pluginId and packetType.
    func onPluginRealtime(_ event: PluginRealtimeEvent)
    /// The app's plugin catalog changed (a plugin enabled, disabled or reconfigured). The SDK has already invalidated its plugin catalog; read plugin entries and configuration again. Arrives a random 0-3 s after the notice, with the notices of 3 s merged into one.
    func onPluginCatalogChanged(_ event: PluginCatalogChangedEvent)
    /// The engine asks the host to handle consent, captureDocument, pickFile, scanCode, locateOnce, collectSealed, viewProtected, reauthenticate or openFlow. Answer with completePluginCapabilityRequest({requestId, result}) within 10 minutes. closeFlow is a notification and does not require a response.
    func onPluginCapabilityRequest(_ event: PluginCapabilityRequestEvent)
    /// Something for an open web bundle page: post envelope (a bridge event) to the page as it is; close the page when close is set (withdrawn, suspended, disabled, replaced, evicted or signedOut).
    func onPluginBundleEvent(_ event: PluginBundleEvent)
}

public extension PluginEventListener {
    func onPluginRealtime(_ event: PluginRealtimeEvent) {}
    func onPluginCatalogChanged(_ event: PluginCatalogChangedEvent) {}
    func onPluginCapabilityRequest(_ event: PluginCapabilityRequestEvent) {}
    func onPluginBundleEvent(_ event: PluginBundleEvent) {}
}
