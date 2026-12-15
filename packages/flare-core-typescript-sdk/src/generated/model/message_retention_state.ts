/** GENERATED. Do not edit by hand. */
import type { ContentVisibility } from './content_visibility';
import type { MessageRetentionLifecycle } from './message_retention_lifecycle';

/** Viewer-specific retention projection. All timestamps are Unix milliseconds. */
export interface MessageRetentionState {
  /** wire: `lifecycle`. Retention lifecycle. */
  lifecycle: MessageRetentionLifecycle;
  /** wire: `contentVisibility`. Visibility of the stored content. */
  contentVisibility: ContentVisibility;
  /** wire: `firstTriggeredAt`. Time of the first authorized open. */
  firstTriggeredAt?: number;
  /** wire: `expireAt`. Server deadline. */
  expireAt?: number;
  /** wire: `expiredAt`. Time of expiry. */
  expiredAt?: number;
  /** wire: `purgedAt`. Time of deletion. */
  purgedAt?: number;
}
