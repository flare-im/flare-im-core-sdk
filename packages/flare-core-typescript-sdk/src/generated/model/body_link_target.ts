/** GENERATED. Do not edit by hand. */
import type { BodyLinkActivation } from './body_link_activation';

/** A normalized HTTP(S) destination and its activation decision. */
export interface BodyLinkTarget {
  /** wire: `url`. Normalized HTTP or HTTPS destination. */
  url: string;
  /** wire: `host`. Normalized destination host for presentation. */
  host: string;
  /** wire: `activation`. Core's decision on direct activation or confirmation. */
  activation: BodyLinkActivation;
}
