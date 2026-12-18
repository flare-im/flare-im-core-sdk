import type { NativeBridge } from '../../generated/contract/bridge_contract';
import { DefaultFlareImClient } from '../../generated/adapter/defaultFlareImClient';
import type { DefaultEventsApi } from '../../generated/adapter/module/DefaultEventsApi';
import { WebMediaApi } from './media/WebMediaApi';
import { browserMediaScopeProviders } from './media/browserMediaScopeProvider';

type EventAttachableBridge = NativeBridge & {
  attachEventEmitter?: (api: DefaultEventsApi) => void;
};

/** Web IM client: WASM/core transport with web-optimized media (gateway URL + Cache API). */
export class WebFlareImClient extends DefaultFlareImClient {
  declare readonly media: WebMediaApi;

  constructor(bridge: NativeBridge) {
    super(bridge);
    (bridge as EventAttachableBridge).attachEventEmitter?.(this.events as DefaultEventsApi);
    const innerMedia = (this as DefaultFlareImClient).media;
    const mediaScope = browserMediaScopeProviders.get(bridge);
    if (mediaScope) browserMediaScopeProviders.set(innerMedia, mediaScope);
    const media = WebMediaApi.fromInner(innerMedia, messageId => this.messages.getMessage({ messageId }));
    Object.assign(this, { media });
  }
}
