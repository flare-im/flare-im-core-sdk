/** GENERATED. Do not edit by hand. */
import type { UserPresence } from './user_presence';

/** Presence of the requested users, one entry per distinct requested id, in request order. */
export interface BatchGetUserPresenceResponse {
  /** wire: `presences`. One entry per requested user. */
  presences: UserPresence[];
}
