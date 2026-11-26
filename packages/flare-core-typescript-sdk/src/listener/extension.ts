/** GENERATED. Do not edit by hand. */
import type { EventCallback } from './common';
import type { ExtensionEvent } from '../model';

/** Extension listener callbacks. */
export interface ExtensionEventListener {
  /** An extension published an event on the core event stream (extension.event, e.g. source update, eventType update.state): every one whose payload is a JSON object, in the order the core published them. Filter by source and eventType; unsubscribe the returned subscription when done. */
  onExtensionEvent?(event: ExtensionEvent): void;
}
