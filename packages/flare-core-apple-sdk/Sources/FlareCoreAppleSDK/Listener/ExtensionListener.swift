import Foundation

/// GENERATED. Do not edit by hand.
/// Extension listener callbacks.
public protocol ExtensionEventListener: AnyObject {
    /// An extension published an event on the core event stream (extension.event, e.g. source update, eventType update.state): every one whose payload is a JSON object, in the order the core published them. Filter by source and eventType; unsubscribe the returned subscription when done.
    func onExtensionEvent(_ event: ExtensionEvent)
}

public extension ExtensionEventListener {
    func onExtensionEvent(_ event: ExtensionEvent) {}
}
