/** GENERATED. Do not edit by hand. */
import type { EventCallback } from './common';
import type { ConnectionStatus, ConnectionSyncStateEvent, ServerClockResponse } from '../model';

/** Connection listener callbacks. */
export interface ConnectionEventListener {
  /** The connection status changed (connection://status). Replace the held status whole and hand it to the Kit ConnectionNotice unchanged. */
  onConnectionStatusChanged?(event: ConnectionStatus): void;
  /** The coarse sync state hint of the connection changed (connection.sync_state_changed). */
  onConnectionSyncStateChanged?(event: ConnectionSyncStateEvent): void;
  /** The core estimated the server clock for the first time, or the estimate moved by a second or more (connection.server_clock). Use it instead of polling connection.get_server_clock. */
  onServerClockChanged?(event: ServerClockResponse): void;
}
