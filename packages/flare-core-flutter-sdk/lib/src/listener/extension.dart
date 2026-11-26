// GENERATED. Do not edit by hand.
import '../model/model.dart';

/// Extension listener callbacks.
abstract class ExtensionEventListener {
  const ExtensionEventListener();
  /// An extension published an event on the core event stream (extension.event, e.g. source update, eventType update.state): every one whose payload is a JSON object, in the order the core published them. Filter by source and eventType; unsubscribe the returned subscription when done.
  void onExtensionEvent(ExtensionEvent event) {}
}
