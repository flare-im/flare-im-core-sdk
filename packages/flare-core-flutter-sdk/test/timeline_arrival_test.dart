import 'dart:convert';
import 'dart:io';

import 'package:flare_core_flutter_sdk/flare_core_flutter_sdk.dart';
import 'package:flare_core_flutter_sdk/src/generated/adapter/codec/wire_codec.dart';
import 'package:test/test.dart';

/// The timeline arrival vectors (`sdk-spec/golden/view/timeline-arrival.json`), shared by every platform package.
void main() {
  final vectors = (jsonDecode(File('../../sdk-spec/golden/view/timeline-arrival.json').readAsStringSync()) as Map)
      .cast<String, Object?>();
  final cases = (vectors['cases'] as List).cast<Map<String, Object?>>();

  test('has cases', () => expect(cases, isNotEmpty));

  for (final vector in cases) {
    test(vector['name'] as String, () {
      final state = TimelineViewState();
      for (final step in (vector['steps'] as List).cast<Map<String, Object?>>()) {
        if (step.containsKey('open')) {
          state.open(viewOpenResponseFromJson(step['open']));
        } else if (step.containsKey('event')) {
          state.receive(viewUpdateFromJson(step['event']));
        } else if (step.containsKey('snapshot')) {
          state.replace(viewOpenResponseFromJson(step['snapshot']));
        } else if (step.containsKey('page')) {
          state.paged(timelineViewPageResponseFromJson(step['page']));
        } else {
          final want = (step['expect'] as Map).cast<String, Object?>();
          expect(state.rows.map(timelineRowKey).toList(), want['rows']);
          expect(state.revision, want['revision']);
          expect(state.needsSnapshot, want['needsSnapshot']);
          expect(state.hasOlder, want['hasOlder']);
          expect(state.hasNewer, want['hasNewer']);
          expect(state.attachedToLatest, want['attachedToLatest']);
          if (want['freshness'] case final Map<String, Object?> checkpoint) {
            expect(state.freshness?.firstSyncComplete, checkpoint['firstSyncComplete']);
            expect(state.freshness?.localVersion, checkpoint['localVersion']);
            expect(state.freshness?.lastSyncedAt, checkpoint['lastSyncedAt']);
          }
        }
      }
    });
  }

  test('a message without its row key is refused', () {
    final open = (cases.first['steps'] as List).cast<Map<String, Object?>>().firstWhere((step) => step.containsKey('open'));
    final data = ((open['open'] as Map)['snapshot'] as Map)['data'] as Map;
    final row = {...((data['messages'] as List).first as Map).cast<String, Object?>(), 'timelineKey': ''};
    expect(() => timelineRowKey(messageFromJson(row)), throwsArgumentError);
  });
}
