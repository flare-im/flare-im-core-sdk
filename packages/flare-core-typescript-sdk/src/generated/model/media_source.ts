/** GENERATED. Do not edit by hand. */
import type { MediaSourceKind } from './media_source_kind';

/** Where the media of an outgoing message comes from. uploaded: the media service file id. path: a local file path (Unix, Windows or UNC). uri: a platform URI (file://, content://, ph://, assets-library://, rnfs://, wxfile://, uni://, asset://). blob: a browser blob: URL or a data:<mime>;name=<encoded name>;size=<bytes>;base64,... URL. Core never guesses the kind from the text. */
export interface MediaSource {
  /** wire: `kind`. Which kind of string value is. */
  kind: MediaSourceKind;
  /** wire: `value`. The uploaded id, path, URI or URL. */
  value: string;
}
