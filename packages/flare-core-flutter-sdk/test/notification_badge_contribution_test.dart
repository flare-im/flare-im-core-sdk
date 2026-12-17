import 'dart:convert';
import 'dart:io';

import 'package:flare_im_core_sdk/flare_core_flutter_sdk.dart';
import 'package:test/test.dart';

void main() {
  test('setBadgeContribution sends the golden request', () async {
    final bridge = _RecordingBridge();
    final client = FlareCoreSdk.createClientWithBridge(bridge);

    await client.notification.setBadgeContribution(
      const SetBadgeContributionRequest(key: 'example.pending', count: 3),
    );

    expect(
      bridge.requests['notification.set_badge_contribution'],
      _golden('requests/notification_set_badge_contribution.json'),
    );
  });
}

Map<String, Object?> _golden(String relative) {
  final file = File('../../sdk-spec/golden/$relative');
  return (jsonDecode(file.readAsStringSync()) as Map).cast<String, Object?>();
}

final class _RecordingBridge implements NativeBridge {
  final requests = <String, Object?>{};

  @override
  Future<T> invoke<T>(NativeCallDescriptor descriptor,
      [Object? request]) async {
    requests[descriptor.operation] = request;
    return null as T;
  }
}
