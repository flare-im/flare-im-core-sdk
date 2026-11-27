/** GENERATED. Do not edit by hand. */
import type { ConnectionQuality } from './connection_quality';

/** One online device of a user. */
export interface DevicePresence {
  /** wire: `deviceId`. Device id. */
  deviceId: string;
  /** wire: `platform`. Device platform. */
  platform: string;
  /** wire: `model`. Device model. */
  model: string;
  /** wire: `osVersion`. OS version. */
  osVersion: string;
  /** wire: `lastActiveTimeMs`. Last activity (ms). */
  lastActiveTimeMs: Record<string, unknown>;
  /** wire: `priority`. Device priority. */
  priority: Record<string, unknown>;
  /** wire: `tokenVersion`. Token version. */
  tokenVersion: Record<string, unknown>;
  /** wire: `connectionQuality`. Link quality when measured. */
  connectionQuality?: ConnectionQuality;
  /** wire: `conversationId`. Conversation the device is in, when it reported one. */
  conversationId: string;
  /** wire: `gatewayId`. Gateway holding the link. */
  gatewayId: string;
  /** wire: `serverId`. Server holding the link. */
  serverId: string;
}
