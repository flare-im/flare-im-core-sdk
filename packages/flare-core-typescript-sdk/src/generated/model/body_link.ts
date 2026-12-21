/** GENERATED. Do not edit by hand. */
import type { BodyLinkRange } from './body_link_range';
import type { BodyLinkTarget } from './body_link_target';

/** An actionable, display-only annotation of a timeline message body. */
export interface BodyLink {
  /** wire: `path`. JSON Pointer from the content payload (message.content on the wire, message.content.data in the SDK). At any docJson field, continue into the parsed RichDoc. The empty pointer identifies a root link card. */
  path: string;
  /** wire: `range`. Omitted for the entire RichDoc link node or link card. */
  range?: BodyLinkRange;
  /** wire: `rawUrl`. Complete source address on every span of a RichDoc link, before normalization. Use it for routing. */
  rawUrl: string;
  /** wire: `target`. Destination and activation decision for the annotated text or node. */
  target: BodyLinkTarget;
}
