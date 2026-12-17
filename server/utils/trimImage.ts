import sharp from "sharp";

const OPAQUE = 250;
const MAX_INSET = 96;

/**
 * Crops away a transparent margin (and rounded, transparent corners) around a photo.
 *
 * Images exported from design tools often carry padding, a drop shadow and rounded corners on a
 * transparent canvas. Shown with object-cover, that margin appears as a grey/dark strip along the
 * edges. This finds the largest centred rectangle whose border is fully opaque and crops to it.
 * Images without an alpha channel, or without a transparent edge, are returned unchanged.
 */
export async function trimTransparentMargin(input: Buffer): Promise<Buffer> {
  const image = sharp(input, { failOn: "none" });
  const meta = await image.metadata();

  if (!meta.hasAlpha || !meta.width || !meta.height) {
    return input;
  }

  const { data, info } = await image.clone().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const alpha = (x: number, y: number) => data[(y * width + x) * channels + channels - 1];

  const edgeIsTransparent =
    alpha(0, 0) < OPAQUE ||
    alpha(width - 1, 0) < OPAQUE ||
    alpha(0, height - 1) < OPAQUE ||
    alpha(width - 1, height - 1) < OPAQUE;

  if (!edgeIsTransparent) {
    return input;
  }

  // Walk in from each edge along the centre lines to the first opaque pixel.
  const midY = height >> 1;
  const midX = width >> 1;
  let left = 0;
  while (left < width && alpha(left, midY) < OPAQUE) left++;
  let right = width - 1;
  while (right > left && alpha(right, midY) < OPAQUE) right--;
  let top = 0;
  while (top < height && alpha(midX, top) < OPAQUE) top++;
  let bottom = height - 1;
  while (bottom > top && alpha(midX, bottom) < OPAQUE) bottom--;

  if (right - left < 16 || bottom - top < 16) {
    return input;
  }

  // Step inwards until the whole border of the rectangle is opaque (clears rounded corners).
  const borderIsOpaque = (inset: number) => {
    const x0 = left + inset;
    const x1 = right - inset;
    const y0 = top + inset;
    const y1 = bottom - inset;
    for (let x = x0; x <= x1; x++) {
      if (alpha(x, y0) < OPAQUE || alpha(x, y1) < OPAQUE) return false;
    }
    for (let y = y0; y <= y1; y++) {
      if (alpha(x0, y) < OPAQUE || alpha(x1, y) < OPAQUE) return false;
    }
    return true;
  };

  let inset = 0;
  while (inset < MAX_INSET && !borderIsOpaque(inset)) inset++;

  if (inset >= MAX_INSET) {
    return input;
  }

  const region = {
    left: left + inset,
    top: top + inset,
    width: right - left - 2 * inset + 1,
    height: bottom - top - 2 * inset + 1,
  };

  return sharp(input, { failOn: "none" }).extract(region).toBuffer();
}
