import 'dart:convert';
import 'dart:io';

import 'package:flare_im_core_sdk/flare_core_flutter_sdk.dart';
import 'package:test/test.dart';

void main() {
  test('reportReachFacts leaves unset facts out and decodes the golden plan',
      () async {
    final response = _golden('responses/lifecycle_report_reach_facts.json');
    final bridge = _RecordingBridge({'lifecycle.report_reach_facts': response});
    final client = FlareCoreSdk.createClientWithBridge(bridge);

    final plan = await client.lifecycle.reportReachFacts(
      const ReachFacts(residentSwitch: true, residentRunning: false),
    );

    expect(bridge.requests['lifecycle.report_reach_facts'],
        _golden('requests/lifecycle_report_reach_facts.json'));
    expect(plan.level, ReachLevel.periodic);
    expect(plan.backgroundLink, isTrue);
    expect(plan.periodicCatchUp, isTrue);
  });

  test('a level this SDK does not know reads as foreground', () async {
    final bridge = _RecordingBridge({
      'lifecycle.report_reach_facts': {
        'level': 'satellite',
        'backgroundLink': false,
        'periodicCatchUp': false,
      },
    });
    final client = FlareCoreSdk.createClientWithBridge(bridge);

    final plan = await client.lifecycle.reportReachFacts(const ReachFacts());

    expect(bridge.requests['lifecycle.report_reach_facts'], isEmpty);
    expect(plan.level, ReachLevel.foreground);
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
