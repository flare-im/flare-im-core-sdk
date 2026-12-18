import { describe, expect, it } from "vitest";

import { drawCopyPicturePng, drawPictureVariants, fitPicture, type PictureCanvasEnvironment } from "./pictureCanvas";

interface Drawn {
  width: number;
  height: number;
  filledWhite: boolean;
  encoded?: { type: string; quality?: number };
}

/** A canvas that records what was drawn and answers pixels of one colour and alpha. */
function environment(width: number, height: number, alpha = 255, decodes = true) {
  const canvases: Drawn[] = [];
  let closed = 0;
  const env: PictureCanvasEnvironment = {
    decode: async () => {
      if (!decodes) throw new Error("unsupported");
      return { width, height, close: () => void closed++ } as unknown as ImageBitmap;
    },
    canvas: (w, h) => {
      const drawn: Drawn = { width: w, height: h, filledWhite: false };
      canvases.push(drawn);
      const context = {
        fillStyle: "",
        imageSmoothingEnabled: false,
        imageSmoothingQuality: "low" as ImageSmoothingQuality,
        fillRect() {
          drawn.filledWhite = context.fillStyle === "#ffffff";
        },
        drawImage() {},
        getImageData(_x: number, _y: number, w2: number, h2: number) {
          const data = new Uint8ClampedArray(w2 * h2 * 4);
          for (let i = 0; i < data.length; i += 4) {
            data.set([10, 20, 30, drawn.filledWhite ? 255 : alpha], i);
          }
          return { data };
        },
      };
      return {
        getContext: () => context,
        convertToBlob: async (options: { type: string; quality?: number }) => {
          drawn.encoded = options;
          return new Blob([new Uint8Array(w * h > 1_000_000 ? 90 : 10)], { type: options.type });
        },
      };
    },
  };
  return { env, canvases, closed: () => closed };
}

const photo = { bytes: new Uint8Array([0xff, 0xd8, 0xff]), mimeType: "image/jpeg" };

describe("drawPictureVariants", () => {
  it("fits the long edge the way the core does", () => {
    expect(fitPicture(4032, 3024, 2560)).toEqual([2560, 1920]);
    expect(fitPicture(3024, 4032, 800)).toEqual([600, 800]);
    expect(fitPicture(640, 480, 800)).toEqual([640, 480]);
    expect(fitPicture(100_000, 10, 800)).toEqual([800, 1]);
  });

  it("makes the thumbnail and the compressed copy the core asks for, as JPEG on white", async () => {
    const { env, canvases, closed } = environment(4032, 3024);
    const result = await drawPictureVariants(
      {
        ...photo,
        thumbnail: { edge: 800, quality: 0.75 },
        compressed: { edge: 2560, quality: 0.85 },
        sampleEdge: 32,
      },
      env,
    );
    expect(result).not.toBeNull();
    expect(result!.width).toBe(4032);
    expect(result!.height).toBe(3024);
    expect(result!.transparent).toBe(false);
    expect([result!.thumbnail!.width, result!.thumbnail!.height]).toEqual([800, 600]);
    expect([result!.compressed!.width, result!.compressed!.height]).toEqual([2560, 1920]);
    expect(result!.compressed!.bytes.length).toBe(90);
    const encoded = canvases.filter((canvas) => canvas.encoded);
    expect(encoded.map((canvas) => [canvas.width, canvas.encoded])).toEqual([
      [800, { type: "image/jpeg", quality: 0.75 }],
      [2560, { type: "image/jpeg", quality: 0.85 }],
    ]);
    expect(encoded.every((canvas) => canvas.filledWhite)).toBe(true);
    // A JPEG is never probed for transparency: only the two encodes and the blurhash sample.
    expect(canvases).toHaveLength(3);
    expect([result!.sample.width, result!.sample.height]).toEqual([32, 24]);
    expect(result!.sample.rgb.length).toBe(32 * 24 * 3);
    expect(Array.from(result!.sample.rgb.slice(0, 3))).toEqual([10, 20, 30]);
    expect(closed()).toBe(1);
  });

  it("keeps a transparent picture's file and makes only its thumbnail", async () => {
    const { env } = environment(1200, 1200, 0);
    const result = await drawPictureVariants(
      {
        bytes: new Uint8Array([0x89, 0x50]),
        mimeType: "image/png",
        thumbnail: { edge: 800, quality: 0.75 },
        compressed: { edge: 2560, quality: 0.85 },
        sampleEdge: 32,
      },
      env,
    );
    expect(result!.transparent).toBe(true);
    expect(result!.compressed).toBeNull();
    expect(result!.thumbnail).not.toBeNull();
  });

  it("makes nothing the core does not ask for", async () => {
    const { env, canvases } = environment(640, 480);
    const result = await drawPictureVariants({ ...photo, sampleEdge: 32 }, env);
    expect(result!.thumbnail).toBeNull();
    expect(result!.compressed).toBeNull();
    expect(canvases.filter((canvas) => canvas.encoded)).toHaveLength(0);
  });

  it("answers null when the browser cannot decode the picture or has no canvas", async () => {
    const { env } = environment(10, 10, 255, false);
    expect(await drawPictureVariants({ ...photo, sampleEdge: 32 }, env)).toBeNull();
    expect(await drawPictureVariants({ ...photo, sampleEdge: 32 }, null)).toBeNull();
  });
});

it("writes a static PNG at the requested edge while preserving transparency", async () => {
  const { env, canvases, closed } = environment(4096, 2048, 10);
  const result = await drawCopyPicturePng({ ...photo, operation: "copyPng", maxEdge: 2560 }, env);
  expect(result).toMatchObject({ width: 2560, height: 1280 });
  expect(canvases).toEqual([{
    width: 2560, height: 1280, filledWhite: false, encoded: { type: "image/png" },
  }]);
  expect(closed()).toBe(1);
});
