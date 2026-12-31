"use client";

import { useEffect, useEffectEvent } from "react";
import { SelectField } from "@/components/admin/project-form/fields";
import { postImageMaxWidth } from "@/lib/content/posts";
import type { PostImageBlock, PostImageSize } from "@/types";

const options: Array<{ value: PostImageSize; label: string }> = [
  { value: "full", label: "Full width: wider than the text" },
  { value: "medium", label: "Medium: as wide as the text" },
  { value: "small", label: "Small: centred, about half the page" },
  { value: "original", label: "Original: the size of the uploaded file" },
];

function hintFor({ src, size, width, height }: PostImageBlock) {
  if (size !== "original") return "Phones always scale pictures down to fit the screen.";
  if (!src.trim()) return "Add a picture to see its size.";
  if (!width || !height) return "The size of this file is not known yet. Until then it is shown at full width.";
  return width > postImageMaxWidth
    ? `The file is ${width} × ${height} px. It is scaled down to ${postImageMaxWidth} px wide to fit the page.`
    : `Shown at ${width} × ${height} px, and smaller on phones.`;
}

type PictureSizeProps = {
  block: PostImageBlock;
  onChange: (size: PostImageSize) => void;
  onMeasured: (src: string, width: number, height: number) => void;
};

/** How large a picture is shown in the article. */
export function PictureSize({ block, onChange, onMeasured }: PictureSizeProps) {
  const { src, size = "full", width, height } = block;
  const report = useEffectEvent(onMeasured);

  // Uploads come with their size. Pictures added with a link are measured when it is needed.
  const unmeasured = size === "original" && !(width && height) ? src.trim() : "";
  useEffect(() => {
    if (!unmeasured) return;
    const image = new window.Image();
    image.onload = () => {
      if (image.naturalWidth && image.naturalHeight) {
        report(src, image.naturalWidth, image.naturalHeight);
      }
    };
    image.src = unmeasured;
    return () => {
      image.onload = null;
    };
  }, [src, unmeasured]);

  return (
    <SelectField
      label="Size in the article"
      value={size}
      options={options}
      onChange={(value) => onChange(value as PostImageSize)}
      hint={hintFor(block)}
    />
  );
}
