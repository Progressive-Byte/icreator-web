export type ImageCrop = {
  /** Figma image-transform diagonal scale + offset (crop rectangle in the source). */
  m00: number;
  m11: number;
  m02: number;
  m12: number;
};

/** next/image only loads the site's own files and Cloudinary uploads. */
export const isSiteImage = (src: string) =>
  /^(\/(?!\/)|https:\/\/res\.cloudinary\.com\/)/i.test(src.trim());
