package flare_core_harmony_cangjie_sdk.model.entity

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// The host's answer to a plugin.capability_request event.
public class PluginCapabilityCompletion {
    // wire: `requestId`. The event's requestId.
    public let requestId: UInt64
    // wire: `result`. Optional. consent: {decision: once, always or deny} (only always is kept); captureDocument and pickFile: {file: {fileName, contentType, bytes: [0..255]}} (a document photo compressed, without EXIF); locateOnce: {location: {latitude, longitude, accuracyM?}}; collectSealed: {secret: string}; viewProtected: {opened: true}; reauthenticate: {completion: JsonObject}, the input for the approved completion operation. openFlow: {cancelled: true} when the viewer closes the modal, or {unavailable: true} when the host cannot open it. Keep the request pending while the entry page is open. Do not answer closeFlow notices. Other requests may instead be {cancelled: true} (the viewer backed out) or {unavailable: true} (the host could not); absent counts as unavailable.
    public let result: ?String

    public init(requestId!: UInt64, result!: ?String) {
        this.requestId = requestId
        this.result = result
    }
}
