package com.flare.im.model.event

/** GENERATED. Do not edit by hand. */
/** An event an extension published on the core event stream (extension.event): an extension pack, a host runtime or the engine itself. Delivered in the order the core published it; an event whose payload is not a JSON object does not reach this listener. Route by source, then eventType. */
data class ExtensionEvent(
    /** wire: `source`. The publisher's namespace, e.g. update or im. */
    val source: String = "",
    /** wire: `eventType`. The publisher's event type, e.g. update.state. */
    val eventType: String = "",
    /** wire: `payload`. Publisher-defined JSON object payload. */
    val payload: Map<String, Any?> = emptyMap(),
)
