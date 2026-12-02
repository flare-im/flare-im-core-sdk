/** GENERATED. Do not edit by hand. */
import type { DevicePresence } from './device_presence';
import type { PresenceDisplay } from './presence_display';
import type { PresenceFreshness } from './presence_freshness';

/** A user's presence as the core reads it. */
export interface UserPresence {
  /** wire: `userId`. User id. */
  userId: string;
  /** wire: `isOnline`. Whether any device is online. */
  isOnline: boolean;
  /** wire: `status`. Status the user set (online, busy, away, offline, invisible). */
  status: string;
  /** wire: `lastSeenMs`. Last time seen (ms); 0 when never seen. */
  lastSeenMs: number;
  /** wire: `devices`. Online devices. */
  devices: DevicePresence[];
  /** wire: `display`. Presence to show, projected by the core: busy or away while online with that status, otherwise online; offline when seen before; absent for a user never seen. */
  display?: PresenceDisplay;
  /** wire: `freshness`. Freshness of the locally observed or fetched presence. */
  freshness: PresenceFreshness;
}
