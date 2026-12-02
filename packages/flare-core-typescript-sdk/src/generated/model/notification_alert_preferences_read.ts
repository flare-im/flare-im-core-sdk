/** GENERATED. Do not edit by hand. */
import type { NotificationAlertPreferences } from './notification_alert_preferences';
import type { TimelineFreshness } from './timeline_freshness';

/** Local alert preferences and their completed checkpoint. */
export interface NotificationAlertPreferencesRead {
  /** wire: `value`.  */
  value?: NotificationAlertPreferences;
  /** wire: `freshness`.  */
  freshness: TimelineFreshness;
}
