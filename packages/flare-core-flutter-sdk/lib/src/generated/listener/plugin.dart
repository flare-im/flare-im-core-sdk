// GENERATED. Do not edit by hand.
import '../model/model.dart';

/// Plugin listener callbacks.
abstract class PluginEventListener {
  const PluginEventListener();
  /// A plugin delivered a realtime packet to this user's online connections (im.realtime.deliver): online only, at most once, never stored. Expired packets and payloads that are not JSON objects never arrive. Route by pluginId and packetType.
  void onPluginRealtime(PluginRealtimeEvent event) {}
  /// The app's plugin catalog changed (a plugin enabled, disabled or reconfigured). The SDK has already invalidated its plugin catalog; read plugin entries and configuration again. Arrives a random 0-3 s after the notice, with the notices of 3 s merged into one.
  void onPluginCatalogChanged(PluginCatalogChangedEvent event) {}
  /// The engine asks the host to handle consent, captureDocument, pickFile, scanCode, locateOnce, collectSealed, viewProtected, reauthenticate or openFlow. Answer with completePluginCapabilityRequest({requestId, result}) within 10 minutes. closeFlow is a notification and does not require a response.
  void onPluginCapabilityRequest(PluginCapabilityRequestEvent event) {}
  /// Something for an open web bundle page: post envelope (a bridge event) to the page as it is; close the page when close is set (withdrawn, suspended, disabled, replaced, evicted or signedOut).
  void onPluginBundleEvent(PluginBundleEvent event) {}
}
