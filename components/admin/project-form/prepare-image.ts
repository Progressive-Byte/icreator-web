/** Vercel rejects request bodies over 4.5 MB, so stay safely below it. */
const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
/** Twice the widest the site shows an image, which keeps it sharp on high-density screens. */
const MAX_WIDTH = 2400;

export const acceptedImageTypes = ["image/jpeg", "image/png", "image/webp", "image/avif"];

function encode(canvas: HTMLCanvasElement, quality: number) {
  return new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", quality));
}

/** Returns small files untouched; larger ones are re-encoded as WebP, at most 2400px wide. */
export async function prepareImage(file: File): Promise<File> {
  if (!acceptedImageTypes.includes(file.type)) {
    throw new Error(`${file.name}: use a JPG, PNG, WebP or AVIF image.`);
  }
  if (file.size <= MAX_UPLOAD_BYTES) return file;

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error(`${file.name}: the image could not be read.`);
  });
  const scale = Math.min(1, MAX_WIDTH / bitmap.width);
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  for (const quality of [0.92, 0.85, 0.75]) {
    const blob = await encode(canvas, quality);
    if (blob && blob.size <= MAX_UPLOAD_BYTES) {
      return new File([blob], file.name.replace(/\.\w+$/, "") + ".webp", { type: blob.type });
    }
  }

  throw new Error(`${file.name}: too large to upload. Export it under 4 MB or split it in two.`);
}
