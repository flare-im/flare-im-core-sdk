package flare_core_harmony_cangjie_sdk.model.common.error

import flare_core_harmony_cangjie_sdk.model.entity.MessageSendFailureKind

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// Stable error payload used by lifecycle and async notification failures.
public class SdkErrorPayload {
    // wire: `code`. Stable machine-readable error code.
    public let code: String
    // wire: `machineReason`. Optional. Server's typed reason (ErrorDetail.reason, e.g. a PreSend rejection code); empty or absent for local failures.
    public let machineReason: ?String
    // wire: `message`. Human-readable error message.
    public let message: String
    // wire: `operation`. Optional. Operation that failed.
    public let operation: ?String
    // wire: `retryable`. Optional. Whether retrying may succeed.
    public let retryable: ?Bool
    // wire: `details`. Opaque diagnostic details.
    public let details: String
    // wire: `kind`. Optional. Send failures only (message.send_failed): notConnected (nothing reached the server, safe to send again once connected), unknown (the server may have it; confirm through sync first), rejected (refused by the server or a local check). The kit picks the words.
    public let kind: ?MessageSendFailureKind

    public init(code!: String, machineReason!: ?String, message!: String, operation!: ?String, retryable!: ?Bool, details!: String, kind!: ?MessageSendFailureKind) {
        this.code = code
        this.machineReason = machineReason
        this.message = message
        this.operation = operation
        this.retryable = retryable
        this.details = details
        this.kind = kind
    }
}
