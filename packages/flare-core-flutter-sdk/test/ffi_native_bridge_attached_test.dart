import 'dart:io';

import 'package:flare_im_core_sdk/flare_core_flutter_sdk.dart';
import 'package:test/test.dart';

void main() {
  // Needs a built `libflare_im_core_sdk_ffi` for the current binding contract:
  // the bindings resolve C symbols and cannot be replaced by a fake.
  final library = Platform.environment['FLARE_FFI_TEST_LIBRARY'];
  final skip = library == null
      ? 'set FLARE_FFI_TEST_LIBRARY to a built native library'
      : false;

  group('FfiNativeBridge attached to a host handle', () {
    late FfiNativeBridge host;
    late int handle;

    setUp(() async {
      host = FfiNativeBridge(libraryPath: library);
      final created =
          await host.invoke<Map<String, Object?>>(NativeCallMap.sdkCreate);
      handle = created['handle']! as int;
    });

    tearDown(() => host.invoke<void>(NativeCallMap.sdkDispose));

    test('sdk.create returns the given handle', () async {
      final attached = FfiNativeBridge(
        libraryPath: library,
        attachedHandle: handle,
      );

      final created =
          await attached.invoke<Map<String, Object?>>(NativeCallMap.sdkCreate);
      expect(created['handle'], handle);
    }, skip: skip);

    test('dispose drops its own subscriptions and keeps the handle', () async {
      final attached = FfiNativeBridge(
        libraryPath: library,
        attachedHandle: handle,
      );
      await attached.invoke<Map<String, Object?>>(
        NativeCallMap.eventSubscribe,
        {'handler': (int eventType, Object? payload) {}},
      );
      await attached.setConnectTokenRefresher(() async => 'token');

      await attached.invoke<void>(NativeCallMap.sdkDispose);

      // Released, the handle would refuse a refresher.
      await host.setConnectTokenRefresher(() async => 'token');
      await host.setConnectTokenRefresher(null);
      final again =
          await attached.invoke<Map<String, Object?>>(NativeCallMap.sdkCreate);
      expect(again['handle'], handle);
    }, skip: skip);

    test('process-wide hard reset and unsubscribe all are refused', () async {
      final attached = FfiNativeBridge(
        libraryPath: library,
        attachedHandle: handle,
      );
      final refused = isA<FlareSdkException>()
          .having((error) => error.code, 'code', 'unsupported_operation');

      await expectLater(
        attached.invoke<void>(NativeCallMap.sdkHardReset),
        throwsA(refused.having(
            (error) => error.operation, 'operation', 'sdk.hard_reset')),
      );
      await expectLater(
        attached.invoke<void>(NativeCallMap.eventUnsubscribeAll),
        throwsA(refused.having(
            (error) => error.operation, 'operation', 'event.unsubscribe_all')),
      );
      // Both refused before reaching the core: the host's handle still works.
      await host.setConnectTokenRefresher(null);
    }, skip: skip);
  });
}
