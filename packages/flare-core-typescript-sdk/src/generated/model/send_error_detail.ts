/** GENERATED. Do not edit by hand. */

/** Structured rejection the server attached to a failed send ACK. */
export interface SendErrorDetail {
  /** wire: `code`. Server error code. */
  code: number;
  /** wire: `reason`. Machine-readable reason, e.g. a PreSend rejection code. */
  reason: string;
  /** wire: `message`. Human-readable message. */
  message: string;
  /** wire: `track`. Trace id for support; may be empty. */
  track: string;
}
