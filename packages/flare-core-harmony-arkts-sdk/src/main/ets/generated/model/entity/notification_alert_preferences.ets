// GENERATED. Do not edit by hand.
import { AlertQuietHours } from './alert_quiet_hours';
import { MultiDeviceAlertPolicy } from './multi_device_alert_policy';
import { NotificationPreview } from './notification_preview';

/** 设置页「提醒」显示的值。 */
export interface NotificationAlertPreferences {
  /** wire: `multiDevice`.  */
  multiDevice: MultiDeviceAlertPolicy;
  /** wire: `preview`.  */
  preview: NotificationPreview;
  /** wire: `quietHours`.  */
  quietHours: AlertQuietHours;
  /** wire: `sound`. Allow the notification alert sound. */
  sound: boolean;
  /** wire: `vibration`. Allow vibration on devices that support it. */
  vibration: boolean;
}
