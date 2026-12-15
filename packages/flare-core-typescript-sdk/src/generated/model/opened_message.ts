/** GENERATED. Do not edit by hand. */

/** Single-use result. Do not log, persist or cache the content. */
export interface OpenedMessage {
  /** wire: `expired`. No content may be displayed. */
  expired: boolean;
  /** wire: `text`. Text for the current viewer. */
  text?: string;
  /** wire: `imageBase64`. Inline JPEG or PNG bytes as standard base64. */
  imageBase64?: string;
  /** wire: `firstTriggeredAt`. First authorized open in Unix milliseconds. */
  firstTriggeredAt?: number;
  /** wire: `expireAt`. Display deadline in Unix milliseconds. */
  expireAt?: number;
  /** wire: `remainingMs`. Remaining display time at delivery in milliseconds. */
  remainingMs: number;
}
