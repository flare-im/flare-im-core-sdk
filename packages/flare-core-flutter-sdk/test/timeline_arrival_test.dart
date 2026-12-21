import 'dart:convert';
import 'dart:io';

import 'package:flare_im_core_sdk/flare_core_flutter_sdk.dart';
import 'package:flare_im_core_sdk/src/generated/adapter/codec/wire_codec.dart';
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

  test('resolves body link text after the Engine snapshot, prepend, append and upsert', () {
    final fixture = jsonDecode(
      File('../../sdk-spec/golden/view/timeline-body-links.json').readAsStringSync(),
    ) as Map;
    final state = TimelineViewState()..open(viewOpenResponseFromJson(fixture['open']));

    final forwarded = ['必应', 'example.com', 'https://exam', 'ple.org'];
    final older = ['https://example.org'];
    final card = ['https://example.net'];
    List<List<String>> rendered() => state.rows.map(_renderedBodyLinks).toList();
    expect(rendered(), [forwarded]);
    expect(state.rows.first.bodyLinks!.map((link) => link.target.activation), [
      BodyLinkActivation.confirmHidden,
      BodyLinkActivation.confirmSuspicious,
      BodyLinkActivation.direct,
      BodyLinkActivation.direct,
    ]);
    expect(state.rows.first.bodyLinks!.map((link) => link.rawUrl), [
      'https://www.bing.com',
      'https://other.test',
      'https://example.org',
      'https://example.org',
    ]);
    final updates = fixture['updates'] as List;
    expect(updates, hasLength(3));
    final after = [
      [older, forwarded],
      [older, forwarded, card],
      [older, ['example.org:8443/path'], card],
    ];
    for (final (index, event) in updates.indexed) {
      state.receive(viewUpdateFromJson(event));
      expect(state.needsSnapshot, isFalse);
      expect(rendered(), after[index]);
    }
  });

  test('a message without its row key is refused', () {
    final open = (cases.first['steps'] as List).cast<Map<String, Object?>>().firstWhere((step) => step.containsKey('open'));
    final data = ((open['open'] as Map)['snapshot'] as Map)['data'] as Map;
    final row = {...((data['messages'] as List).first as Map).cast<String, Object?>(), 'timelineKey': ''};
    expect(() => timelineRowKey(messageFromJson(row)), throwsArgumentError);
  });
}

List<String> _renderedBodyLinks(Message row) {
  return (row.bodyLinks ?? []).map((link) {
    Object? displayed = row.content?.data;
    expect(link.path.isEmpty || link.path.startsWith('/'), isTrue);
    for (final part in link.path.split('/').skip(1)) {
      final key = part.replaceAll('~1', '/').replaceAll('~0', '~');
      displayed = switch (displayed) {
        List<Object?> items => items[int.parse(key)],
        Map<String, Object?> fields => fields[key],
        _ => throw StateError('Cannot resolve ${link.path} at $key'),
      };
      if (key == 'docJson') displayed = jsonDecode(displayed as String);
    }
    if (link.range case final range?) {
      final text = displayed as String;
      expect(range.start + range.length, lessThanOrEqualTo(text.length));
      return text.substring(range.start, range.start + range.length);
    }
    final node = displayed as Map;
    if (link.path.isEmpty) return node['title'] as String;
    expect(node['type'], 'link');
    final children = (node['children'] as List).cast<Map<String, Object?>>();
    expect(children.every((child) => child['type'] == 'text'), isTrue);
    return children.map((child) => child['text'] as String).join();
  }).toList();
}
