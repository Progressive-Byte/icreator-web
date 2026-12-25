import { z } from "zod";
import { isSiteImage } from "../../lib/image-crop";

/** An image shown through next/image, which only loads local and Cloudinary files. May be empty. */
export const siteImage = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .refine(
      (value) => value === "" || isSiteImage(value),
      "Upload the image instead of linking to another site",
    );
