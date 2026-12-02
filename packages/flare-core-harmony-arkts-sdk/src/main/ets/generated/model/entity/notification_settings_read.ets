// GENERATED. Do not edit by hand.
import { TimelineFreshness } from './timeline_freshness';
import { UserNotificationSettings } from './user_notification_settings';

/** Local notification settings and their completed checkpoint. */
export interface NotificationSettingsRead {
  /** wire: `value`.  */
  value?: UserNotificationSettings;
  /** wire: `freshness`.  */
  freshness: TimelineFreshness;
}
