import type { NativeBridge } from '../../generated/contract/bridge_contract';
import { DefaultFlareImClient } from '../../generated/adapter/defaultFlareImClient';
import type { DefaultEventsApi } from '../../generated/adapter/module/DefaultEventsApi';
import type { WebProductionBridge } from './webProductionBridge';
import { WebMediaApi } from './media/WebMediaApi';

type EventAttachableBridge = NativeBridge & {
  attachEventEmitter?: (api: DefaultEventsApi) => void;
  attachCopyPictureReader?: WebProductionBridge['attachCopyPictureReader'];
};

/** Web IM client: WASM/core transport with web-optimized media (gateway URL + Cache API). */
export class WebFlareImClient extends DefaultFlareImClient {
  declare readonly media: WebMediaApi;

  constructor(bridge: NativeBridge) {
    super(bridge);
    (bridge as EventAttachableBridge).attachEventEmitter?.(this.events as DefaultEventsApi);
    const innerMedia = (this as DefaultFlareImClient).media;
    const media = WebMediaApi.fromInner(innerMedia);
    Object.assign(this, { media });
    (bridge as EventAttachableBridge).attachCopyPictureReader?.((request) => media.readCopyImage(request));
  }
}
