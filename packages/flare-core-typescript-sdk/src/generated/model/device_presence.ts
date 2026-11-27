/** GENERATED. Do not edit by hand. */
import type { DeviceConnectionQuality } from './device_connection_quality';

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
  lastActiveTimeMs: number;
  /** wire: `priority`. Device priority. */
  priority: number;
  /** wire: `tokenVersion`. Token version. */
  tokenVersion: number;
  /** wire: `connectionQuality`. Link quality when measured. */
  connectionQuality?: DeviceConnectionQuality;
  /** wire: `conversationId`. Conversation the device is in, when it reported one. */
  conversationId: string;
  /** wire: `gatewayId`. Gateway holding the link. */
  gatewayId: string;
  /** wire: `serverId`. Server holding the link. */
  serverId: string;
}
