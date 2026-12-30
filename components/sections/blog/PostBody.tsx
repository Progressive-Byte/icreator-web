import Image from "next/image";
import { toParagraphs } from "@/lib/content/posts";
import type { PostBlock } from "@/types";

const columnClass = "mx-auto w-full max-w-[760px]";

/** The article itself. Pictures are wider than the text and keep their own proportions. */
export function PostBody({ blocks, lang }: { blocks: PostBlock[]; lang?: string }) {
  return (
    <div lang={lang} className="flex flex-col gap-6 text-[17px] leading-[1.7] text-ink-soft sm:text-[18px]">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          return (
            <h2
              key={index}
              className={`${columnClass} mt-6 text-balance text-[1.625rem] font-medium leading-[1.2] tracking-[-0.02em] text-navy sm:text-[2rem]`}
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "image") {
          return (
            <Image
              key={index}
              src={block.src}
              alt={block.alt}
              width={block.width ?? 1600}
              height={block.height ?? 1000}
              sizes="(min-width: 1100px) 1000px, 94vw"
              className="mx-auto my-4 block h-auto w-full max-w-[1000px] rounded-[14px]"
            />
          );
        }
        return toParagraphs(block.text).map((paragraph, i) => (
          <p key={`${index}-${i}`} className={`${columnClass} whitespace-pre-line wrap-anywhere`}>
            {paragraph}
          </p>
        ));
      })}
    </div>
  );
}
