import { beforeEach, describe, expect, it, vi } from 'vitest';

import { NativeCallMap } from '../../generated/contract/bridge_contract';
import { ffiContractVersion } from '../../generated/contract/sdk_contract';

const tauri = vi.hoisted(() => ({
  invoke: vi.fn(),
  listen: vi.fn(),
}));

vi.mock('@tauri-apps/api/core', () => ({
  invoke: tauri.invoke,
}));

vi.mock('@tauri-apps/api/event', () => ({
  listen: tauri.listen,
}));

describe('Tauri TypeScript SDK adapter', () => {
  beforeEach(() => {
    tauri.invoke.mockReset();
    tauri.listen.mockReset();
  });

  it('uses dedicated lifecycle commands and contract invoke JSON for generated SDK APIs', async () => {
    const { TauriNativeBridge } = await import('./index');
    const bridge = new TauriNativeBridge();

    tauri.invoke.mockImplementation(async (command: string) => {
      if (command === 'sdk_ffi_contract_version') {
        return { version: ffiContractVersion };
      }
      if (command === 'sdk_invoke_json') {
        return true;
      }
      return undefined;
    });

    const sdkConfig = {
      endpoints: { baseUrl: "http://127.0.0.1:50050", websocketUrl: "ws://127.0.0.1:60051" },
    };
    await bridge.invoke(NativeCallMap.sdkInit, { environment: 'development', sdkConfig });
    const connected = await bridge.invoke<boolean>(NativeCallMap.sdkIsConnected);

    expect(connected).toBe(true);
    expect(tauri.invoke).toHaveBeenCalledWith('sdk_init', { environment: 'development', sdkConfig });
    expect(tauri.invoke).toHaveBeenCalledWith('sdk_ffi_contract_version');
    expect(tauri.invoke).toHaveBeenCalledWith('sdk_invoke_json', {
      apiId: 'sdk.is_connected',
      requestJson: '{}',
    });
  });

  it('rejects with the structured SDK error the command rejected with', async () => {
    const { TauriNativeBridge } = await import('./index');
    const { FlareSdkException } = await import('../../generated/bridge/flareSdkException');
    const bridge = new TauriNativeBridge();
    tauri.invoke.mockImplementation(async (command: string) => {
      if (command === 'sdk_ffi_contract_version') {
        return { version: ffiContractVersion };
      }
      throw {
        code: 'OPERATION_FAILED',
        reason: 'sdk.plugin.rejected',
        retryable: false,
        httpStatus: 422,
        machineReason: 'CALL_FULL',
        message: '错误 [OPERATION_FAILED] sdk.plugin.rejected',
        operation: 'sdk.is_connected',
      };
    });

    const error = await bridge.invoke(NativeCallMap.sdkIsConnected).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(FlareSdkException);
    expect(error).toMatchObject({
      code: 'OPERATION_FAILED',
      reason: 'sdk.plugin.rejected',
      retryable: false,
      httpStatus: 422,
      machineReason: 'CALL_FULL',
      operation: 'sdk.is_connected',
    });
  });

  it('rejects stale native contracts before submitting a command', async () => {
    const { TauriNativeBridge } = await import('./index');
    const bridge = new TauriNativeBridge();
    const actual = 'flare-im-ffi/v1';
    tauri.invoke.mockResolvedValue({ version: actual });

    await expect(bridge.invoke(NativeCallMap.sdkIsConnected)).rejects.toMatchObject({
      code: 'contract.version_mismatch',
      operation: 'diagnostics.ffi_contract_version',
      details: { expected: ffiContractVersion, actual, transport: 'tauri-command' },
    });
    expect(tauri.invoke.mock.calls).toEqual([['sdk_ffi_contract_version']]);
  });

  it('uses the Core endpoint contract from init through connection status', async () => {
    const { FlareCoreSdk } = await import('./index');
    tauri.invoke.mockImplementation(async (command: string, args?: { apiId: string }) => {
      if (command === 'sdk_ffi_contract_version') return { version: ffiContractVersion };
      if (args?.apiId === 'connection.replace_endpoints') return { revision: 2, changed: true };
      if (args?.apiId === 'connection.get_status') {
        return { phase: 'online', attempt: 0, developmentMode: false, endpointRevision: 2 };
      }
    });
    const client = FlareCoreSdk.createClient();
    const endpoints = { baseUrl: 'https://core.example', websocketUrl: 'wss://core.example/ws' };
    await client.init({ endpoints, installPlatformLifecycle: false });
    expect(tauri.invoke).toHaveBeenCalledWith('sdk_init', {
      environment: undefined,
      sdkConfig: { endpoints },
    });

    const replacement = { ...endpoints, mediaBaseUrl: 'https://media.example' };
    expect(await client.connection.replaceEndpoints(replacement)).toEqual({ revision: 2, changed: true });
    const call = tauri.invoke.mock.calls.find(
      ([command, args]) => command === 'sdk_invoke_json' && args?.apiId === 'connection.replace_endpoints',
    );
    expect(JSON.parse(call?.[1].requestJson ?? '{}')).toEqual(replacement);
    expect((await client.connection.getStatus()).endpointRevision).toBe(2);
  });

  it('connects Tauri event channels to DefaultEventsApi when creating the default client', async () => {
    const { FlareCoreSdk } = await import('./index');
    const unlisten = vi.fn();
    let statusPayload: ((event: { payload: unknown }) => void) | undefined;

    tauri.listen.mockImplementation(async (channel: string, handler: (event: { payload: unknown }) => void) => {
      if (channel === 'connection://status') {
        statusPayload = handler;
      }
      return unlisten;
    });
    tauri.invoke.mockImplementation(async (command: string) => {
      if (command === 'sdk_ffi_contract_version') {
        return { version: ffiContractVersion };
      }
      return undefined;
    });

    const client = FlareCoreSdk.createClient();
    const received: unknown[] = [];
    client.events.addEventListener({
      onConnectionStatusChanged(status) {
        received.push(status);
      },
    });

    await client.events.subscribeEventsBatch({});
    statusPayload?.({
      payload: {
        phase: 'actionRequired', quality: null, endpointRevision: 2,
        protocol: 'ws', rttMs: null, attempt: 0, nextRetryAt: null, reason: 'kicked', developmentMode: false,
      },
    });

    expect(received).toEqual([{
      phase: 'actionRequired',
      endpointRevision: 2,
      protocol: 'ws',
      attempt: 0,
      reason: 'kicked',
      developmentMode: false,
    }]);
  });

  it('answers token refresh requests with the one host function', async () => {
    const { FlareCoreSdk, CONNECT_TOKEN_REFRESH_EVENT } = await import('./index');
    let refreshRequested: ((event: { payload: unknown }) => void) | undefined;
    const unlisten = vi.fn();
    tauri.listen.mockImplementation(async (channel: string, handler: (event: { payload: unknown }) => void) => {
      if (channel === CONNECT_TOKEN_REFRESH_EVENT) refreshRequested = handler;
      return unlisten;
    });
    const completed = new Promise<Record<string, unknown>>((resolve) => {
      tauri.invoke.mockImplementation(async (command: string, args?: Record<string, unknown>) => {
        if (command === 'sdk_ffi_contract_version') return { version: ffiContractVersion };
        if (command === 'sdk_complete_connect_token_refresh') {
          resolve(args ?? {});
          return true;
        }
        return undefined;
      });
    });

    const client = FlareCoreSdk.createClient();
    const refresher = vi.fn(async () => 'fresh-token');
    await client.setConnectTokenRefresher(refresher);

    expect(tauri.invoke).toHaveBeenCalledWith('sdk_set_connect_token_refresher', { enabled: true });
    refreshRequested?.({ payload: { requestId: 7 } });
    await expect(completed).resolves.toEqual({ requestId: 7, token: 'fresh-token' });
    expect(refresher).toHaveBeenCalledTimes(1);

    await client.setConnectTokenRefresher(null);
    expect(tauri.invoke).toHaveBeenCalledWith('sdk_set_connect_token_refresher', { enabled: false });
    expect(unlisten).toHaveBeenCalledTimes(1);
  });

  it('drops queued callbacks when one window disposes its shared SDK bridge', async () => {
    const { TauriNativeBridge } = await import('./index');
    const first = new TauriNativeBridge();
    const second = new TauriNativeBridge();
    const firstEvents = { emit: vi.fn() };
    const secondEvents = { emit: vi.fn() };
    first.attachEventEmitter(firstEvents);
    second.attachEventEmitter(secondEvents);

    const callbacks: Array<(event: { payload: unknown }) => void> = [];
    const statusUnlisteners = [vi.fn(), vi.fn()];
    tauri.listen.mockImplementation(async (channel: string, callback: (event: { payload: unknown }) => void) => {
      if (channel !== 'connection://status') return vi.fn();
      return statusUnlisteners[callbacks.push(callback) - 1];
    });
    tauri.invoke.mockImplementation(async (command: string) => {
      if (command === 'sdk_ffi_contract_version') return { version: ffiContractVersion };
      return { phase: 'idle' };
    });

    await first.invoke(NativeCallMap.eventSubscribeBatch);
    await second.invoke(NativeCallMap.eventSubscribeBatch);
    const status = (endpointRevision: number) => ({ phase: 'idle', endpointRevision, attempt: 0, developmentMode: false });
    const deliver = (revision: number) => {
      callbacks.forEach((callback) => callback({ payload: status(revision) }));
    };
    deliver(1);

    const closing = first.invoke(NativeCallMap.sdkDispose);
    deliver(2);
    await closing;
    deliver(3);

    expect(firstEvents.emit).toHaveBeenCalledTimes(1);
    expect(secondEvents.emit.mock.calls.map(([event]) => event.endpointRevision)).toEqual([1, 2, 3]);
    expect(firstEvents.emit.mock.calls).toEqual(secondEvents.emit.mock.calls.slice(0, 1));
    expect(statusUnlisteners[0]).toHaveBeenCalledTimes(1);
    expect(statusUnlisteners[1]).not.toHaveBeenCalled();
    expect(await second.invoke(NativeCallMap.connectionGetStatus)).toEqual({ phase: 'idle' });
    expect(tauri.invoke.mock.calls).toEqual([
      ['sdk_ffi_contract_version'],
      ['sdk_invoke_json', { apiId: 'connection.get_status', requestJson: '{}' }],
    ]);
  });

  it('answers without a token when the host function has none', async () => {
    const { TauriNativeBridge, CONNECT_TOKEN_REFRESH_EVENT } = await import('./index');
    let refreshRequested: ((event: { payload: unknown }) => void) | undefined;
    tauri.listen.mockImplementation(async (channel: string, handler: (event: { payload: unknown }) => void) => {
      if (channel === CONNECT_TOKEN_REFRESH_EVENT) refreshRequested = handler;
      return vi.fn();
    });
    const completed = new Promise<Record<string, unknown>>((resolve) => {
      tauri.invoke.mockImplementation(async (command: string, args?: Record<string, unknown>) => {
        if (command === 'sdk_ffi_contract_version') return { version: ffiContractVersion };
        if (command === 'sdk_complete_connect_token_refresh') resolve(args ?? {});
        return undefined;
      });
    });

    const bridge = new TauriNativeBridge();
    await bridge.setConnectTokenRefresher(async () => null);
    refreshRequested?.({ payload: { requestId: 8 } });
    await expect(completed).resolves.toEqual({ requestId: 8 });
  });

  it('rejects an overloaded command with the typed error', async () => {
    const { TauriNativeBridge, OverloadedError } = await import('./index');
    const bridge = new TauriNativeBridge();
    tauri.invoke.mockImplementation(async (command: string) => {
      if (command === 'sdk_ffi_contract_version') return { version: ffiContractVersion };
      throw { code: 'OVERLOADED', message: 'shedding load', retryable: true, retryAfterMs: 2500 };
    });

    const error = await bridge.invoke(NativeCallMap.connectionGetStatus).catch((e: unknown) => e);

    expect(error).toBeInstanceOf(OverloadedError);
    expect(error).toMatchObject({ code: 'OVERLOADED', retryAfterMs: 2500, operation: 'connection.get_status' });
  });
});
