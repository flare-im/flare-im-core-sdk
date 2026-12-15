/** GENERATED. Do not edit by hand. */
import type { AlertQuietHours } from './alert_quiet_hours';
import type { MultiDeviceAlertPolicy } from './multi_device_alert_policy';
import type { NotificationPreview } from './notification_preview';

/** 设置页「提醒」显示的值。 */
export interface NotificationAlertPreferences {
  /** wire: `foregroundAlerts`. Show foreground alerts outside the focused conversation. */
  foregroundAlerts: boolean;
  /** wire: `multiDevice`.  */
  multiDevice: MultiDeviceAlertPolicy;
  /** wire: `preview`.  */
  preview: NotificationPreview;
  /** wire: `quietHours`.  */
  quietHours: AlertQuietHours;
  /** wire: `sound`. Allow the system default notification sound. */
  sound: boolean;
  /** wire: `vibration`. Allow vibration on devices that support it. */
  vibration: boolean;
}
