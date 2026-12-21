import 'package:flare_im_core_sdk/flare_core_flutter_sdk.dart';
import 'package:test/test.dart';

void main() {
  test('media dispatch plans attachments and prepares a quoted image', () async {
    final bridge = _MediaBridge();
    final media = FlareCoreSdk.createClientWithBridge(bridge).media;
    final plan = await media.planAttachments(const PlanAttachmentsRequest(
      candidates: [
        AttachmentCandidate(
          name: 'image.png',
          sizeBytes: 128,
          headerBase64: 'iVBORw==',
          source: AttachmentSource.paste,
        ),
      ],
    ));
    expect(plan.album, [0]);
    expect(plan.rejected.single.limit, 9);
    final image = await media.copyableImage(const CopyableImageRequest(
      messageId: 'quote',
      imageIndex: 1,
      quoted: true,
    ));
    expect(image.pngBase64, 'iVBORw==');
    expect([image.width, image.height], [2, 3]);
  });

  test('message save passes a one-time directory and decodes the saved file',
      () async {
    final media = FlareCoreSdk.createClientWithBridge(_MediaBridge()).media;
    final scoped = await media.saveMessageMedia(const SaveMessageMediaRequest(
      messageId: 'original',
      imageIndex: 1,
      targetDirectory: '/tmp/album',
    ));
    final file = scoped.saved.single;
    expect(file.path, '/tmp/album/IMG_01.png');
    expect(file.directory, '/tmp/album');
    expect(file.fileName, 'IMG_01.png');
    expect(file.sizeBytes, 68);
    expect(file.fromCache, isTrue);
    expect(file.downloadKey, 'image-1');

    final normal = await media.saveMessageMedia(
      const SaveMessageMediaRequest(messageId: 'original'),
    );
    expect(normal.saved.single.directory, '/downloads');
  });
}

class _MediaBridge implements NativeBridge {
  @override
  Future<T> invoke<T>(NativeCallDescriptor descriptor, [Object? request]) async {
    switch (descriptor.operation) {
      case 'flare.media.plan_attachments':
        expect(request, {
          'candidates': [
            {
              'name': 'image.png',
              'sizeBytes': 128,
              'headerBase64': 'iVBORw==',
              'source': 'paste',
            },
          ],
        });
        return <String, Object?>{
          'album': [0],
          'messages': <Object>[],
          'rejected': [
            {
              'index': 9,
              'reasonCode': 'flare.media.attachment_count_exceeded',
              'limit': 9,
            },
          ],
        } as T;
      case 'flare.media.copyable_image':
        expect(request, {'messageId': 'quote', 'imageIndex': 1, 'quoted': true});
        return <String, Object?>{'pngBase64': 'iVBORw==', 'width': 2, 'height': 3} as T;
      case 'media.save_message_media':
        final staging = (request as Map)['targetDirectory'] != null;
        expect(request, {
          'messageId': 'original',
          if (staging) 'imageIndex': 1,
          if (staging) 'targetDirectory': '/tmp/album',
        });
        final directory = staging ? '/tmp/album' : '/downloads';
        return <String, Object?>{
          'saved': [
            {
              'path': '$directory/IMG_01.png',
              'directory': directory,
              'fileName': 'IMG_01.png',
              'sizeBytes': 68,
              'fromCache': true,
              'downloadKey': 'image-1',
            },
          ],
        } as T;
      default:
        throw StateError(descriptor.operation);
    }
  }

  @override
  dynamic noSuchMethod(Invocation invocation) => super.noSuchMethod(invocation);
}
