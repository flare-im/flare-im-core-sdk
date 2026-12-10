import Foundation

/// GENERATED. Do not edit by hand.
/// The engine asks the host to do its part of a plugin host capability; answer requests with completePluginCapabilityRequest. Notices do not take replies.
public struct PluginCapabilityRequestEvent: Sendable {
    /// wire: `requestId`. Pass it back with the result.
    public let requestId: UInt64
    /// wire: `method`. consent, captureDocument, pickFile, scanCode, locateOnce, collectSealed, viewProtected, reauthenticate, restoreSession, openFlow, or the closeFlow notice.
    public let method: String
    /// wire: `request`. consent: {pluginId, pluginVersion, capability, params?}; captureDocument: {pluginId, side, accept, maxBytes}; pickFile: {pluginId, capability, accept, maxBytes}; scanCode: {pluginId}; locateOnce: {pluginId, precision}; collectSealed: {pluginId, kind, prompt}; viewProtected: {pluginId, fileId}; reauthenticate: {pluginId, action, challengeOperation, completeOperation, expectedRevision, purpose, challenge}; restoreSession: {pluginId, userId}, answer {restored: true} after restoring the same account or {cancelled: true}; openFlow: {flowId, pluginId, page, arguments: {flowId, input}, locale, conversationId: string or null, parentFlowId: string or null}; closeFlow (never answered): {flowId}.
    public let request: [String: AnySendable]

    public init(requestId: UInt64 = 0, method: String = "", request: [String: AnySendable] = [:]) {
        self.requestId = requestId
        self.method = method
        self.request = request
    }
}
