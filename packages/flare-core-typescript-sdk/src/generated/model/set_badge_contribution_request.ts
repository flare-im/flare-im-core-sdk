/** GENERATED. Do not edit by hand. */

/** What business code adds to the app icon badge under an opaque key. */
export interface SetBadgeContributionRequest {
  /** wire: `count`. Items the key adds to the badge; 0 removes the key. */
  count: number;
  /** wire: `key`. The caller's own key, 1 to 128 bytes; setting it again replaces its count. */
  key: string;
}
