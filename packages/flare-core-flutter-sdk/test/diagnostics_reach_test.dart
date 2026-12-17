import 'dart:convert';
import 'dart:io';

import 'package:flare_im_core_sdk/flare_core_flutter_sdk.dart';
import 'package:test/test.dart';

void main() {
  test('diagnoseReach sends the golden request without unset facts', () async {
    final bridge = _RecordingBridge(
        {'diagnostics.reach': _golden('responses/diagnostics_reach.json')});
    final client = FlareCoreSdk.createClientWithBridge(bridge);

    await client.diagnostics.diagnoseReach(
      const ReachDiagnosisRequest(
        notificationPermission: 'notDetermined',
        batteryExempt: false,
        autoStartSettings: true,
        standbyBucket: 'rare',
        lastExit: 'userRequested',
        lastExitAtMs: 1765000000000,
      ),
    );

    final sent = bridge.requests['diagnostics.reach'] as Map<String, Object?>;
    expect(sent, _golden('requests/diagnostics_reach.json'));
    expect(sent.containsKey('backgroundRestricted'), isFalse);
  });

  test('diagnoseReach decodes the golden diagnosis', () async {
    final bridge = _RecordingBridge(
        {'diagnostics.reach': _golden('responses/diagnostics_reach.json')});
    final client = FlareCoreSdk.createClientWithBridge(bridge);

    final diagnosis =
        await client.diagnostics.diagnoseReach(const ReachDiagnosisRequest());

    expect(diagnosis.status, 'warn');
    expect(diagnosis.level, ReachLevel.periodic);
    expect(diagnosis.checks.map((check) => check.id), [
      'push',
      'residentLink',
      'standbyBucket',
      'lastExit',
      'autoStart',
      'notifications',
      'batteryOptimization',
      'link',
    ]);
    expect(diagnosis.checks[1].value, 'off');
    expect(diagnosis.checks[1].action, 'enableResidentLink');
    expect(diagnosis.lastAlertAtMs, 1765000300000);
    expect(diagnosis.lastRemotePushAtMs, isNull);
    expect(diagnosis.catchUpAlerts, 2);
    expect(jsonDecode(diagnosis.report),
        containsPair('schema', 'flare.reach-diagnosis/v1'));
  });

  test('a level this SDK does not know reads as foreground', () async {
    final bridge = _RecordingBridge({
      'diagnostics.reach': {
        'status': 'ok',
        'level': 'satellite',
        'checks': <Object?>[],
        'catchUpAlerts': 0,
        'report': '{}',
      },
    });
    final client = FlareCoreSdk.createClientWithBridge(bridge);

    final diagnosis =
        await client.diagnostics.diagnoseReach(const ReachDiagnosisRequest());

    expect(bridge.requests['diagnostics.reach'], isEmpty);
    expect(diagnosis.level, ReachLevel.foreground);
    expect(diagnosis.checks, isEmpty);
  });

  test('a check without value or action decodes them as null', () async {
    final bridge = _RecordingBridge({
      'diagnostics.reach': {
        'status': 'advice',
        'level': 'link',
        'checks': [
          {'id': 'autoStart', 'status': 'advice'},
        ],
        'catchUpAlerts': 0,
        'report': '{}',
      },
    });
    final client = FlareCoreSdk.createClientWithBridge(bridge);

    final check = (await client.diagnostics
            .diagnoseReach(const ReachDiagnosisRequest()))
        .checks
        .single;

    expect(check.id, 'autoStart');
    expect(check.status, 'advice');
    expect(check.value, isNull);
    expect(check.action, isNull);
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
