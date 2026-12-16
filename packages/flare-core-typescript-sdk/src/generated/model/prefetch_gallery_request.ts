/** GENERATED. Do not edit by hand. */

/** Request for prefetchGallery: a gallery opened on, or paged to, a picture message of an open timeline view. */
export interface PrefetchGalleryRequest {
  /** wire: `viewId`. Timeline view id returned from openTimeline that the gallery was opened from. */
  viewId: string;
  /** wire: `messageId`. Server or client id of the picture message the gallery shows; it must be a row of the view. */
  messageId: string;
}
