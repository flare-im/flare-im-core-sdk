import 'dart:convert';
import 'dart:io';

import 'package:flare_im_core_sdk/flare_core_flutter_sdk.dart';
import 'package:test/test.dart';

void main() {
  test('wake sends the golden request and decodes both golden answers',
      () async {
    for (final answer in [
      'lifecycle_wake.json',
      'lifecycle_wake_no_next.json',
    ]) {
      final response = _golden('responses/$answer');
      final bridge = _RecordingBridge({'lifecycle.wake': response});
      final client = FlareCoreSdk.createClientWithBridge(bridge);

      final result =
          await client.lifecycle.wake(const WakeRequest(budgetMs: 25000));

      expect(bridge.requests['lifecycle.wake'],
          _golden('requests/lifecycle_wake.json'));
      expect(result.online, response['online']);
      expect(result.nextWakeInMs, response['nextWakeInMs']);
    }
  });

  test('dispose leaves the process-wide unsubscribe to nobody', () async {
    final bridge = _RecordingBridge(const {});
    final client = FlareCoreSdk.createClientWithBridge(bridge);

    await client.dispose();

    expect(bridge.requests.keys, contains('sdk.dispose'));
    expect(bridge.requests.keys, isNot(contains('event.unsubscribe_all')));
  });
}

Map<String, Object?> _golden(String relative) {
  final file = File('../../sdk-spec/golden/$relative');
  return (jsonDecode(file.readAsStringSync()) as Map).cast<String, Object?>();
}

final class _RecordingBridge implements NativeBridge {
  _RecordingBridge(this.answers);

  final Map<String, Object?> answers;
  final requests = <String, Object?>{};

  @override
  Future<T> invoke<T>(NativeCallDescriptor descriptor,
      [Object? request]) async {
    requests[descriptor.operation] = request;
    return answers[descriptor.operation] as T;
  }
}
