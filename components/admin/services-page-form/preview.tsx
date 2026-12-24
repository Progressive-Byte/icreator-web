import { PreviewFrame, PreviewIntro } from "@/components/admin/editor/preview";
import { artBlend } from "@/components/ui/service-surfaces";
import { cn } from "@/lib/utils";
import type { ServicesPageContent } from "@/types";

export type PreviewSection = keyof ServicesPageContent;

function SectionBody({
  content,
  active,
}: {
  content: ServicesPageContent;
  active: PreviewSection;
}) {
  const { hero, situations, ways, quote, faq } = content;

  if (active === "hero") {
    return (
      <div className="bg-hero-sweep rounded-xl px-4 py-8 text-center">
        <PreviewIntro heading={hero.heading} accent={hero.accent} text={hero.paragraph} dark />
        {hero.linkLabel ? (
          <p className="mt-3 text-[10px] text-[#9ad6ff]">{hero.linkLabel} →</p>
        ) : null}
        <div className="mt-4 flex justify-between">
          {[hero.leftArt, hero.rightArt].map(({ src }, index) =>
            src ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={index}
                src={src}
                alt=""
                className={cn("size-14 object-contain", artBlend(src))}
              />
            ) : (
              <span key={index} />
            ),
          )}
        </div>
      </div>
    );
  }

  if (active === "situations") {
    return (
      <div className="bg-sweep rounded-xl px-3 py-6">
        <div className="text-center">
          <PreviewIntro {...situations} dark />
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {situations.items.map((item, index) => (
            <div
              key={index}
              className="min-w-0 rounded-lg border border-white/[0.1] bg-[#05070c] p-2.5 wrap-anywhere"
            >
              <p className="text-[11px] leading-[1.25] text-white">{item.title || "Title"}</p>
              <p className="mt-1 text-[8px] leading-[1.45] text-body">{item.description}</p>
              <p className="mt-1.5 text-[8px] text-[#9ad6ff]">{item.suggest.join(" · ")}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (active === "ways") {
    return (
      <div className="rounded-xl bg-white px-3 py-6 text-center">
        <PreviewIntro {...ways} text={ways.paragraph} />
        <div className="mt-4 flex flex-col gap-2 text-left">
          {ways.items.map((item, index) => (
            <div
              key={index}
              className={cn(
                "rounded-lg p-3 wrap-anywhere",
                item.highlight ? "bg-sweep text-white" : "bg-[#f3f6f9] text-navy",
              )}
            >
              <p className="text-[13px]">{item.title || "Title"}</p>
              <p className="mt-1 text-[9px] leading-[1.45]">{item.description}</p>
              <p className="mt-1.5 text-[8px] leading-[1.45] opacity-70">{item.note}</p>
            </div>
          ))}
        </div>
        {ways.linkLabel ? (
          <p className="mt-3 text-[10px] font-medium text-[#0071d6]">{ways.linkLabel} →</p>
        ) : null}
      </div>
    );
  }

  if (active === "quote") {
    return (
      <div className="bg-sweep rounded-xl px-4 py-8 text-center wrap-anywhere">
        <p className="text-[10px] tracking-[0.14em] text-star">★★★★★</p>
        <p className="mt-3 text-[14px] font-light leading-[1.3] text-body">
          “{quote.lead} <span className="font-normal text-white">{quote.highlight}</span>”
        </p>
        <p className="mt-4 text-[10px] font-medium text-white">{quote.name}</p>
        <p className="text-[9px] text-[#dce3ea]">{quote.role}</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white px-4 py-6">
      <PreviewIntro {...faq} text={faq.paragraph} />
      <ul className="mt-4 border-t border-navy/10 text-[10px] font-medium text-navy wrap-anywhere">
        {faq.items.map((item, index) => (
          <li key={index} className="border-b border-navy/10 py-2">
            {item.question || "Question"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ServicesPagePreview(props: {
  content: ServicesPageContent;
  active: PreviewSection;
}) {
  return (
    <PreviewFrame>
      <SectionBody {...props} />
    </PreviewFrame>
  );
}
