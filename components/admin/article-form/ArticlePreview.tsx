import { PreviewFrame } from "@/components/admin/editor/preview";
import { formatPostDate, postImageMaxWidth, postImageWidth, toParagraphs } from "@/lib/content/posts";
import type { Locale } from "@/lib/i18n/config";
import type { ArticleFormState } from "./model";
import { titleOf } from "./model";

function Picture({
  src,
  className,
  width,
}: {
  src: string;
  className?: string;
  width?: string;
}) {
  return (
    <div style={{ width }} className={`overflow-hidden rounded-md bg-ink/10 ${className ?? ""}`}>
      {src.trim() ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="" className="size-full object-cover" />
      ) : null}
    </div>
  );
}

const dateOf = (form: ArticleFormState, locale: Locale) =>
  form.date ? formatPostDate(`${form.date}T00:00:00.000Z`, locale) : "";

/** The card on the Blog page. */
export function CardPreview({ form }: { form: ArticleFormState }) {
  return (
    <PreviewFrame>
      <div className="rounded-lg bg-white p-4 wrap-anywhere">
        <Picture src={form.coverImage} className="aspect-[16/10]" />
        <p className="mt-3 border-t border-ink/10 pt-3 text-[14px] leading-[1.25] text-navy">
          {titleOf(form) || "Title"}
        </p>
        <p className="mt-1.5 text-[10px] text-ink-muted">{dateOf(form, "en")}</p>
      </div>
    </PreviewFrame>
  );
}

export function ArticlePreview({ form, locale }: { form: ArticleFormState; locale: Locale }) {
  const { title, excerpt, blocks } = form.versions[locale];
  return (
    <PreviewFrame>
      <div className="overflow-hidden rounded-lg bg-white wrap-anywhere">
        <div className="bg-hero-sweep px-4 pt-8 pb-5">
          <p className="text-[8px] text-body">{dateOf(form, locale)}</p>
          <p className="mt-2 text-[18px] leading-[1.1] tracking-[-0.02em] text-white">
            {title || "Title"}
          </p>
          {excerpt ? <p className="mt-2 text-[10px] leading-[1.45] text-mist">{excerpt}</p> : null}
        </div>
        <div className="flex flex-col gap-2.5 p-4 text-[10px] leading-[1.6] text-ink-soft">
          {form.showCover && form.coverImage.trim() ? (
            <Picture src={form.coverImage} className="mb-1.5 aspect-[2/1]" />
          ) : null}
          {blocks.map((block, index) =>
            block.type === "image" ? (
              <Picture
                key={index}
                src={block.src}
                width={`${(postImageWidth(block) / postImageMaxWidth) * 100}%`}
                className="mx-auto min-h-10"
              />
            ) : block.type === "heading" ? (
              <p key={index} className="mt-1 text-[13px] font-medium leading-[1.2] text-navy">
                {block.text}
              </p>
            ) : (
              toParagraphs(block.text).map((paragraph, i) => (
                <p key={`${index}-${i}`} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))
            ),
          )}
        </div>
      </div>
    </PreviewFrame>
  );
}
