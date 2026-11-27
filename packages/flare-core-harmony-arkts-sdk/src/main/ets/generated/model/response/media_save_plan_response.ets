// GENERATED. Do not edit by hand.
import { MediaSavePlanItem } from '../entity/media_save_plan_item';

/** media.save_plan answer. */
export interface MediaSavePlanResponse {
  /** wire: `items`. In message order; empty when the message carries nothing to save. */
  items: Array<MediaSavePlanItem>;
}
