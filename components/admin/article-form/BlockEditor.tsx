"use client";

import { Heading, ImagePlus, Text } from "lucide-react";
import { RowActions } from "@/components/admin/editor/RowActions";
import { PictureSize } from "@/components/admin/article-form/PictureSize";
import {
  Hint,
  ImageField,
  move,
  TextArea,
  TextField,
} from "@/components/admin/project-form/fields";
import { buttonStyles } from "@/components/ui/Button";
import { postLimits } from "@/lib/content/posts";
import type { PostBlock } from "@/types";

const kinds = [
  { type: "text", label: "Text", icon: Text, empty: { type: "text", text: "" } },
  { type: "heading", label: "Heading", icon: Heading, empty: { type: "heading", text: "" } },
  { type: "image", label: "Picture", icon: ImagePlus, empty: { type: "image", src: "", alt: "" } },
] as const;

type BlockEditorProps = {
  blocks: PostBlock[];
  /** Takes an updater, because uploads finish after other edits may have been made. */
  onChange: (update: (blocks: PostBlock[]) => PostBlock[]) => void;
  onUploadingChange: (busy: boolean) => void;
  onError: (message: string) => void;
};

/** The body of an article: text, headings and pictures, one under the other. */
export function BlockEditor({ blocks, onChange, ...upload }: BlockEditorProps) {
  const replace = (index: number, change: (block: PostBlock) => PostBlock) =>
    onChange((current) => current.map((block, i) => (i === index ? change(block) : block)));

  return (
    <div className="flex flex-col gap-3">
      <span className="text-[13px] font-medium text-mist">Article</span>
      <Hint>
        You can paste a whole article into one text box. Leave an empty line between paragraphs.
      </Hint>
      <ol className="flex flex-col gap-3">
        {blocks.map((block, index) => {
          const kind = kinds.find(({ type }) => type === block.type) ?? kinds[0];
          return (
            <li key={index} className="rounded-xl border border-white/[0.1] bg-white/[0.02] p-4 pt-2">
              <div className="mb-1 flex min-h-9 items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-[13px] font-medium text-white/60">
                  <kind.icon size={14} strokeWidth={1.75} />
                  {index + 1}
                </span>
                <RowActions
                  name={`${kind.label} ${index + 1}`}
                  index={index}
                  count={blocks.length}
                  onMove={(to) => onChange((current) => move(current, index, to))}
                  onRemove={() => {
                    const filled = block.type === "image" ? block.src : block.text;
                    if (filled.trim() && !window.confirm(`Remove this ${kind.label.toLowerCase()}?`))
                      return;
                    onChange((current) => current.filter((_, i) => i !== index));
                  }}
                />
              </div>
              {block.type === "image" ? (
                <div className="flex flex-col gap-4">
                  <ImageField
                    label={kind.label}
                    value={{ src: block.src, alt: block.alt }}
                    onChange={({ src, alt }) =>
                      // Width and height belong to the file; the chosen size stays.
                      replace(index, (current) =>
                        current.type === "image" && current.src === src
                          ? { ...current, alt }
                          : {
                              type: "image",
                              src,
                              alt,
                              ...(current.type === "image" && current.size
                                ? { size: current.size }
                                : {}),
                            },
                      )
                    }
                    onUploaded={({ url, width, height }) =>
                      replace(index, (current) =>
                        current.type === "image" && current.src === url
                          ? { ...current, width, height }
                          : current,
                      )
                    }
                    {...upload}
                  />
                  <PictureSize
                    block={block}
                    onChange={(size) =>
                      replace(index, (current) =>
                        current.type === "image" ? { ...current, size } : current,
                      )
                    }
                    onMeasured={(src, width, height) =>
                      replace(index, (current) =>
                        current.type === "image" && current.src === src
                          ? { ...current, width, height }
                          : current,
                      )
                    }
                  />
                </div>
              ) : block.type === "heading" ? (
                <TextField
                  label={kind.label}
                  value={block.text}
                  onChange={(text) => replace(index, () => ({ type: "heading", text }))}
                  maxLength={postLimits.heading}
                />
              ) : (
                <TextArea
                  label={kind.label}
                  value={block.text}
                  onChange={(text) => replace(index, () => ({ type: "text", text }))}
                  maxLength={postLimits.text}
                  rows={Math.min(18, Math.max(5, Math.ceil(block.text.length / 80)))}
                />
              )}
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap gap-2">
        {kinds.map(({ type, label, icon: Icon, empty }) => (
          <button
            key={type}
            type="button"
            disabled={blocks.length >= postLimits.blocks}
            onClick={() => onChange((current) => [...current, { ...empty }])}
            className={buttonStyles({
              variant: "secondary",
              size: "md",
              className: "h-9 gap-2 px-3.5 text-[13px]",
            })}
          >
            <Icon size={14} strokeWidth={1.75} />
            Add {label.toLowerCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
