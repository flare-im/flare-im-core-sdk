/**
 * The browser's half of send-side picture variants. The core decides what to make (thumbnail and
 * compressed copy, their long edges and JPEG qualities) and computes the blurhash; this module only
 * decodes, resizes and encodes with the browser's own codecs (`createImageBitmap` and
 * `OffscreenCanvas.convertToBlob`), so no codec ships in the WASM bundle.
 */

/** One picture to make: the long edge in pixels and the JPEG quality from 0 to 1. */
export interface PictureCanvasTarget {
  edge: number;
  quality: number;
}

/** What the core asks for one picture. */
export interface PictureCanvasRequest {
  bytes: Uint8Array;
  mimeType: string;
  /** Absent: no thumbnail (the picture is small enough to be its own). */
  thumbnail?: PictureCanvasTarget | null;
  /** Absent: the file goes as is. */
  compressed?: PictureCanvasTarget | null;
  /** Long edge of the pixels returned for the blurhash. */
  sampleEdge: number;
}

export interface CopyPicturePngRequest {
  operation: "copyPng";
  bytes: Uint8Array;
  mimeType: string;
  maxEdge?: number;
}

export interface PictureCanvasImage {
  bytes: Uint8Array;
  width: number;
  height: number;
}

export interface PictureCanvasResult {
  /** Decoded size, turned upright. */
  width: number;
  height: number;
  /** Some pixel is not opaque: the file keeps its transparency and is not compressed. */
  transparent: boolean;
  thumbnail: PictureCanvasImage | null;
  compressed: PictureCanvasImage | null;
  /** Packed RGB of a tiny copy laid on white. */
  sample: { width: number; height: number; rgb: Uint8Array };
}

interface Canvas2d {
  fillStyle: string | CanvasGradient | CanvasPattern;
  imageSmoothingEnabled: boolean;
  imageSmoothingQuality: ImageSmoothingQuality;
  fillRect(x: number, y: number, width: number, height: number): void;
  drawImage(image: ImageBitmap, x: number, y: number, width: number, height: number): void;
  getImageData(x: number, y: number, width: number, height: number): { data: Uint8ClampedArray };
}

interface Canvas {
  getContext(kind: "2d"): Canvas2d | null;
  convertToBlob(options: { type: string; quality?: number }): Promise<Blob>;
}

/** The browser calls this module uses; tests give their own. */
export interface PictureCanvasEnvironment {
  decode(blob: Blob): Promise<ImageBitmap>;
  canvas(width: number, height: number): Canvas;
}

function browserEnvironment(): PictureCanvasEnvironment | null {
  if (typeof createImageBitmap !== "function" || typeof OffscreenCanvas !== "function") return null;
  return {
    decode: (blob) => createImageBitmap(blob, { imageOrientation: "from-image" }),
    canvas: (width, height) => new OffscreenCanvas(width, height) as unknown as Canvas,
  };
}

/** `[width, height]` scaled down until the long edge is at most `edge`, as the core computes it. */
export function fitPicture(width: number, height: number, edge: number): [number, number] {
  const long = Math.max(width, height);
  if (long <= edge || edge <= 0) return [width, height];
  const scale = (side: number) => Math.max(1, Math.floor((side * edge) / long));
  return [scale(width), scale(height)];
}

const TRANSPARENCY_PROBE_EDGE = 256;

/** The variants of one picture, or `null` when the browser cannot decode it (the file then goes as is). */
export async function drawPictureVariants(
  request: PictureCanvasRequest,
  environment: PictureCanvasEnvironment | null = browserEnvironment(),
): Promise<PictureCanvasResult | null> {
  if (!environment) return null;
  let bitmap: ImageBitmap;
  try {
    bitmap = await environment.decode(new Blob([request.bytes as BlobPart], { type: request.mimeType }));
  } catch {
    return null;
  }
  try {
    const { width, height } = bitmap;
    if (!width || !height) return null;
    const draw = (edge: number, background: boolean) => {
      const [w, h] = fitPicture(width, height, edge);
      const canvas = environment.canvas(w, h);
      const context = canvas.getContext("2d");
      if (!context) throw new Error("no 2d canvas");
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      if (background) {
        // JPEG has no alpha: transparent parts lie on white, as on native.
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, w, h);
      }
      context.drawImage(bitmap, 0, 0, w, h);
      return { canvas, context, width: w, height: h };
    };
    const encode = async (target: PictureCanvasTarget): Promise<PictureCanvasImage> => {
      const drawn = draw(target.edge, true);
      const blob = await drawn.canvas.convertToBlob({ type: "image/jpeg", quality: target.quality });
      return { bytes: new Uint8Array(await blob.arrayBuffer()), width: drawn.width, height: drawn.height };
    };
    const transparent = request.mimeType !== "image/jpeg" && (() => {
      const probe = draw(TRANSPARENCY_PROBE_EDGE, false);
      const alpha = probe.context.getImageData(0, 0, probe.width, probe.height).data;
      for (let index = 3; index < alpha.length; index += 4) if (alpha[index] < 255) return true;
      return false;
    })();
    const thumbnail = request.thumbnail ? await encode(request.thumbnail) : null;
    const compressed = request.compressed && !transparent ? await encode(request.compressed) : null;
    const small = draw(request.sampleEdge, true);
    const rgba = small.context.getImageData(0, 0, small.width, small.height).data;
    const rgb = new Uint8Array(small.width * small.height * 3);
    for (let pixel = 0, out = 0; pixel < rgba.length; pixel += 4) {
      rgb[out++] = rgba[pixel];
      rgb[out++] = rgba[pixel + 1];
      rgb[out++] = rgba[pixel + 2];
    }
    return {
      width,
      height,
      transparent,
      thumbnail,
      compressed,
      sample: { width: small.width, height: small.height, rgb },
    };
  } catch {
    return null;
  } finally {
    bitmap.close();
  }
}

/** A static PNG produced from the browser's default image (the first frame of GIF). */
export async function drawCopyPicturePng(
  request: CopyPicturePngRequest,
  environment: PictureCanvasEnvironment | null = browserEnvironment(),
): Promise<PictureCanvasImage | null> {
  if (!environment) return null;
  let bitmap: ImageBitmap | undefined;
  try {
    bitmap = await environment.decode(new Blob([request.bytes as BlobPart], { type: request.mimeType }));
    const [width, height] = fitPicture(bitmap.width, bitmap.height, request.maxEdge ?? 0);
    if (!width || !height) return null;
    const canvas = environment.canvas(width, height);
    const context = canvas.getContext("2d");
    if (!context) return null;
    context.drawImage(bitmap, 0, 0, width, height);
    const png = await canvas.convertToBlob({ type: "image/png" });
    return { bytes: new Uint8Array(await png.arrayBuffer()), width, height };
  } catch {
    return null;
  } finally {
    bitmap?.close();
  }
}
