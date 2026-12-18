import type { BrowserMediaScope } from "./browserMediaCache";

export const browserMediaScopeProviders = new WeakMap<object, () => BrowserMediaScope | undefined>();
