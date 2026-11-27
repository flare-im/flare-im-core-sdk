// GENERATED. Do not edit by hand.
import { PresenceDisplay } from '../../entity/presence_display';

/** Presence notification payload. */
export interface PresenceChangedEvent {
  /** wire: `conversationId`. Conversation id when presence is scoped to a conversation. */
  conversationId?: string;
  /** wire: `userId`. User id. */
  userId: string;
  /** wire: `status`. Presence status. */
  status: string;
  /** wire: `display`. Presence to show for the status, projected by the core with the presence.get rule: offline for offline or invisible, busy or away for that status, otherwise online. */
  display?: PresenceDisplay;
  /** wire: `extra`. Opaque presence details. */
  extra: Record<string, string>;
}
