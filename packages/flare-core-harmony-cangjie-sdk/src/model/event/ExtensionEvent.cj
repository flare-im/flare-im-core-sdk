package flare_core_harmony_cangjie_sdk.model.event

// GENERATED. Do not edit by hand.
// Collection/map payloads are represented as raw JSON strings at the bridge boundary.
// An event an extension published on the core event stream (extension.event): an extension pack, a host runtime or the engine itself. Delivered in the order the core published it; an event whose payload is not a JSON object does not reach this listener. Route by source, then eventType.
public class ExtensionEvent {
    // wire: `source`. The publisher's namespace, e.g. update or im.
    public let source: String
    // wire: `eventType`. The publisher's event type, e.g. update.state.
    public let eventType: String
    // wire: `payload`. Publisher-defined JSON object payload.
    public let payload: String

    public init(source!: String, eventType!: String, payload!: String) {
        this.source = source
        this.eventType = eventType
        this.payload = payload
    }
}
