import { z } from "zod";

/**
 * A Figma crop transform, kept when an image is unchanged so the design's framing survives edits.
 * Offsets may be negative: the design places some images slightly inside their frame.
 */
export const cropSchema = z
  .object({
    m00: z.number().gt(0).max(4),
    m11: z.number().gt(0).max(4),
    m02: z.number().gt(-2).lt(2),
    m12: z.number().gt(-2).lt(2),
  })
  .optional();
