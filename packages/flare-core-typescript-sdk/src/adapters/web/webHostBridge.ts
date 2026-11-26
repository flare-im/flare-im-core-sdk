import type { NativeBridge } from '../../generated/contract/bridge_contract';

export type WebHostBridge = NativeBridge;

export function wrapWebHostBridge(bridge: WebHostBridge): NativeBridge {
  return bridge;
}
