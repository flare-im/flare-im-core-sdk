import 'package:flare_im_core_sdk/flare_core_flutter_sdk.dart';
import 'package:test/test.dart';

final class _OpenBridge implements NativeBridge {
  _OpenBridge(this.response);
  final Map<String, Object?> response;
  int calls = 0;

  @override
  Future<T> invoke<T>(NativeCallDescriptor descriptor,
      [Object? request]) async {
    calls++;
    expect(descriptor.operation, 'message.mark_read_and_burn');
    expect(request, {'messageId': 'm'});
    return response as T;
  }

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}

void main() {
  const grant = <String, Object?>{
    'firstTriggeredAt': 1000,
    'expireAt': 11000,
    'remainingMs': 9999,
    'expired': false,
  };
  Future<OpenedMessage> open(Map<String, Object?> response) async {
    final bridge = _OpenBridge(response);
    final client = FlareCoreSdk.createClientWithBridge(bridge);
    try {
      return await client.messages.markMessageReadAndBurn({'messageId': 'm'});
    } finally {
      expect(bridge.calls, 1);
    }
  }

  test('C126 only returns inline image bytes through the open command',
      () async {
    final result = await open({...grant, 'imageBase64': '/9j/'});
    expect(result.imageBase64, '/9j/');
    expect(result.text, isNull);
  });

  test('C127 passes through the remaining server window', () async {
    final result = await open({...grant, 'text': 'sample'});
    expect(result.text, 'sample');
    expect(result.firstTriggeredAt, 1000);
    expect(result.expireAt, 11000);
    expect(result.remainingMs, 9999);
    expect(result.expired, isFalse);
  });

  test('C128 expired yields no body and malformed grants never disclose it',
      () async {
    final result = await open({'expired': true, 'remainingMs': 0});
    expect(result.expired, isTrue);
    expect(result.text, isNull);
    expect(result.imageBase64, isNull);
    for (final malformed in [
      {...grant, 'expired': true, 'text': 'private'},
      {...grant, 'text': 'private', 'imageBase64': 'invalid'},
      {...grant, 'text': 'private', 'remainingMs': '0'},
      {...grant, 'text': 'private', 'remainingMs': 0},
    ]) {
      await expectLater(
          open(malformed),
          throwsA(isA<ArgumentError>().having(
              (e) => e.toString(), 'error', isNot(contains('private')))));
    }
  });
}
