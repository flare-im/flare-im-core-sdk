/** GENERATED. Do not edit by hand. */
import type { TimelineFreshness } from './timeline_freshness';
import type { UserNotificationSettings } from './user_notification_settings';

/** Local notification settings and their completed checkpoint. */
export interface NotificationSettingsRead {
  /** wire: `value`.  */
  value?: UserNotificationSettings;
  /** wire: `freshness`.  */
  freshness: TimelineFreshness;
}
