// GENERATED. Do not edit by hand.

/// The engine asks the host to do its part of a plugin host capability; answer requests with completePluginCapabilityRequest. Notices do not take replies.
final class PluginCapabilityRequestEvent {
  /// wire: `requestId`. Pass it back with the result.
  final int requestId;
  /// wire: `method`. consent, captureDocument, pickFile, scanCode, locateOnce, collectSealed, viewProtected, reauthenticate, restoreSession, openFlow, or the closeFlow notice.
  final String method;
  /// wire: `request`. consent: {pluginId, pluginVersion, capability, params?}; captureDocument: {pluginId, side, accept, maxBytes}; pickFile: {pluginId, capability, accept, maxBytes}; scanCode: {pluginId}; locateOnce: {pluginId, precision}; collectSealed: {pluginId, kind, prompt}; viewProtected: {pluginId, fileId}; reauthenticate: {pluginId, action, challengeOperation, completeOperation, expectedRevision, purpose, challenge}; restoreSession: {pluginId, userId}, answer {restored: true} after restoring the same account or {cancelled: true}; openFlow: {flowId, pluginId, page, arguments: {flowId, input}, locale, conversationId: string or null, parentFlowId: string or null}; closeFlow (never answered): {flowId}.
  final Map<String, Object?> request;

  const PluginCapabilityRequestEvent({
    this.requestId = 0,
    this.method = '',
    this.request = const {},
  });
}
