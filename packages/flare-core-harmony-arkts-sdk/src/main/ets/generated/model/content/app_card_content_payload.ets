// GENERATED. Do not edit by hand.
import { AppCardActionPayload } from '../entity/app_card_action_payload';

/** Application card envelope. Payload bytes and action descriptors are supplied by the owner of the card type. */
export interface AppCardContentPayload {
  /** wire: `appId`.  */
  appId: string;
  /** wire: `cardType`.  */
  cardType: string;
  /** wire: `title`.  */
  title: string;
  /** wire: `subtitle`.  */
  subtitle: string;
  /** wire: `summary`.  */
  summary: string;
  /** wire: `thumbnailUrl`.  */
  thumbnailUrl: string;
  /** wire: `payloadSchema`.  */
  payloadSchema: string;
  /** wire: `payload`.  */
  payload: Array<number>;
  /** wire: `actions`.  */
  actions: Array<AppCardActionPayload>;
  /** wire: `attributes`.  */
  attributes: Record<string, string>;
}
