import type { ReactNode } from "react";
import { useSiteText } from "@/components/admin/editor/chinese";
import { PreviewFrame, PreviewIntro } from "@/components/admin/editor/preview";
import { ServiceVisual } from "@/components/sections/shared/ServiceBlocks";
import { FigmaImage } from "@/components/ui/FigmaImage";
import { ServiceCover } from "@/components/ui/ServiceCover";
import { artBlend, serviceSurfaces } from "@/components/ui/service-surfaces";
import { defaultIncludedTitle, serviceCover } from "@/lib/content/services-content";
import { isSiteImage, type ImageCrop } from "@/lib/image-crop";
import { cn } from "@/lib/utils";
import type { ServiceFeature, ServiceRecord } from "@/types";
import type { ServiceFormState } from "./model";

export type ServicePreviewSection =
  | "card"
  | "hero"
  | "why"
  | "included"
  | "feature"
  | "process"
  | "work"
  | "testimonial"
  | "faq"
  | "pairs"
  | "consult"
  | "settings";

type PreviewProps = {
  form: ServiceFormState;
  slug: string;
  /** Every saved service, for the names of related ones. */
  services: ServiceRecord[];
  active: ServicePreviewSection;
};

const lightPanel = "rounded-xl bg-white px-4 py-6 text-navy wrap-anywhere";
const darkPanel = "bg-sweep rounded-xl px-4 py-6 text-white wrap-anywhere";

/** Beside the fields of a service; follows the open tab. */
export function ServicePreview(props: PreviewProps) {
  return (
    <PreviewFrame>
      <SectionBody {...props} />
    </PreviewFrame>
  );
}

function SectionBody({ form, slug, services, active }: PreviewProps) {
  const { content } = form;
  const t = useSiteText();

  switch (active) {
    case "card":
      return <CardPreview form={form} />;

    case "hero": {
      const { hero, pill } = content;
      return (
        <div className="bg-hero-sweep rounded-xl px-4 py-6 wrap-anywhere">
          {pill ? (
            <span className="mb-1 inline-block rounded-full border border-white/[0.16] px-2 py-0.5 text-[7px] font-semibold uppercase tracking-[0.1em] text-mist">
              {pill}
            </span>
          ) : null}
          <PreviewIntro heading={hero.title[0]} accent={hero.title[1]} text={hero.copy} dark />
          <div className="mt-3 flex flex-wrap gap-1.5 text-[9px] font-medium text-white">
            <span className="hero-cta rounded-md px-2.5 py-1.5">{hero.primary || "Button"}</span>
            <span className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1.5">
              {hero.secondary || "Button"}
            </span>
          </div>
          <div className="relative mt-4">
            <Picture form={form} className="aspect-[7/8] rounded-lg" />
            {hero.facts.map((fact, index) => (
              <div
                key={index}
                className={cn(
                  "absolute left-2.5 max-w-[85%] rounded-lg border border-white/[0.12] bg-navy/80 px-2.5 py-1.5",
                  index === 0 ? "top-2.5" : "bottom-2.5",
                )}
              >
                <p className="text-[12px] leading-[1.2] text-white">{fact.value || "Fact"}</p>
                <p className="text-[8px] text-mist">{fact.label}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case "why":
      return (
        <div className={lightPanel}>
          <p className="text-[17px] leading-[1.2] tracking-[-0.02em]">
            {content.why.statement || "Statement"}{" "}
            <span className="text-ink-muted">{content.why.muted}</span>
          </p>
          <Points items={content.why.points} />
        </div>
      );

    case "included": {
      const [heading, accent] = content.included.title ?? defaultIncludedTitle.map((line) => t(line));
      return (
        <div className={darkPanel}>
          <PreviewIntro
            eyebrow={content.included.eyebrow || t("What’s included")}
            heading={heading}
            accent={accent}
            text={content.included.copy}
            dark
          />
          <ul className="mt-4 text-[10px]">
            {content.included.items.map((item, index) => (
              <li key={index} className="flex gap-2 border-t border-white/[0.12] py-2">
                <span aria-hidden className="text-accent">
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      );
    }

    case "feature":
      return <FeaturePreview feature={content.feature} />;

    case "process":
      return (
        <div className={darkPanel}>
          <PreviewIntro
            eyebrow={t("Process")}
            heading={content.process.title[0]}
            accent={content.process.title[1]}
            text={content.process.pill}
            dark
          />
          <Points items={content.process.steps} dark />
        </div>
      );

    case "work": {
      const cases = content.selectedWork.cases ?? [];
      return (
        <div className={lightPanel}>
          <PreviewIntro
            eyebrow={t("Selected work")}
            heading={content.selectedWork.title[0]}
            accent={content.selectedWork.title[1]}
          />
          <p className="mt-2 text-[10px] font-medium text-[#0071d6]">
            {content.selectedWork.linkLabel} →
          </p>
          {cases.length > 0 ? (
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              {cases.map((item, index) => (
                <div key={index} className="min-w-0">
                  <Photo src={item.image} crop={item.crop} className="aspect-[4/3]" />
                  <p className="mt-1.5 text-[8px] text-ink-muted">{item.company}</p>
                  <p className="text-[10px] leading-[1.25]">{item.title || "Title"}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-lg bg-[#f3f6f9] p-3 text-[10px] text-ink-soft">
              Shows projects from the chosen work category here.
            </p>
          )}
        </div>
      );
    }

    case "testimonial": {
      const quote = content.testimonial;
      return (
        <div className={cn(darkPanel, "text-center")}>
          <p className="text-[10px] tracking-[0.14em] text-star">★★★★★</p>
          <p className="mt-3 text-[14px] font-light leading-[1.3] text-body">
            “{quote.lead} <span className="font-normal text-white">{quote.highlight}</span>”
          </p>
          <p className="mt-4 text-[10px] font-medium">{quote.name}</p>
          <p className="text-[9px] text-[#dce3ea]">{quote.role}</p>
        </div>
      );
    }

    case "faq":
      return (
        <div className={lightPanel}>
          <PreviewIntro eyebrow={t("FAQ")} heading={t("Questions,")} accent={t("answered.")} />
          <ul className="mt-4 border-t border-navy/10 text-[10px] font-medium">
            {content.faqs.map((item, index) => (
              <li key={index} className="border-b border-navy/10 py-2">
                {item.question || "Question"}
              </li>
            ))}
          </ul>
        </div>
      );

    case "pairs":
      return (
        <div className={lightPanel}>
          <p className="text-[17px] leading-[1.1] tracking-[-0.02em]">{t("Pairs well with")}</p>
          <p className="mt-1.5 text-[10px] text-ink-soft">{content.pairs.note}</p>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {content.pairs.items.map((pair, index) => {
              const service = services.find((item) => item.slug === pair.id);
              const cover = service ? serviceCover(service) : undefined;
              return (
                <div key={index} className="min-w-0">
                  {service ? (
                    <ServiceVisual
                      service={{
                        tone: service.tone,
                        art: service.art,
                        ...(cover ? { cover } : {}),
                      }}
                      bordered={false}
                      sizes="160px"
                      className="aspect-[4/3] rounded-lg"
                      artClassName="top-1/2 left-1/2 w-[55%] -translate-x-1/2 -translate-y-1/2"
                    />
                  ) : (
                    <div className="aspect-[4/3] rounded-lg bg-[#f3f6f9]" />
                  )}
                  <p className="mt-1.5 text-[10px]">
                    {service?.shortTitle ?? "Choose a service"} →
                  </p>
                  <p className="text-[8px] leading-[1.4] text-ink-soft">{pair.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      );

    case "consult": {
      const { consult } = content;
      return (
        <div className={darkPanel}>
          <PreviewIntro
            eyebrow={t("Book a consult")}
            heading={consult.title[0]}
            accent={consult.title[1]}
            text={consult.copy}
            dark
          />
          <div className="mt-4 flex flex-col gap-2 rounded-lg border border-white/[0.1] bg-navy/60 p-3 text-[9px]">
            <span>{t("Service")}</span>
            <span className="rounded-md border border-white/[0.12] px-2 py-1.5 text-body">
              {consult.service || "Choose a service"}
            </span>
            <span className="hero-cta rounded-md px-3 py-2 text-center font-medium">
              {consult.button || "Button"}
            </span>
          </div>
        </div>
      );
    }

    case "settings":
      return (
        <div className={lightPanel}>
          <p className="text-[10px] text-ink-muted">Opens {form.pageLink.trim() || `/services/${slug || "…"}`}</p>
          <p className="mt-1 text-[14px] text-[#0071d6]">{form.title || "Service name"}</p>
          <p className="mt-1 text-[10px] leading-[1.5] text-ink-soft">{content.hero.copy}</p>
        </div>
      );
  }
}

function Points({
  items,
  dark,
}: {
  items: { title: string; description: string }[];
  dark?: boolean;
}) {
  return (
    <ol className="mt-4">
      {items.map((item, index) => (
        <li
          key={index}
          className={cn("border-t py-2", dark ? "border-white/[0.12]" : "border-navy/10")}
        >
          <p className="text-[11px]">{item.title || "Title"}</p>
          <p className={cn("text-[9px] leading-[1.45]", dark ? "text-body" : "text-ink-soft")}>
            {item.description}
          </p>
        </li>
      ))}
    </ol>
  );
}

function Photo({ src, crop, className }: { src?: string; crop?: ImageCrop; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-[#e4eaef]", className)}>
      {src && isSiteImage(src) ? <FigmaImage src={src} alt="" crop={crop} sizes="160px" /> : null}
    </div>
  );
}

function FeaturePreview({ feature }: { feature: ServiceFeature }) {
  let body: ReactNode;

  if (feature.kind === "system") {
    body = (
      <p className="mt-4 rounded-lg bg-[#f3f6f9] p-3 text-[10px] text-ink-soft">
        The built-in tiles show here.
      </p>
    );
  } else {
    const cards: { title: string; text: string; image?: string; crop?: ImageCrop }[] =
      feature.kind === "channels"
        ? feature.groups.map((group) => ({
            title: group.title,
            text: [group.caption, group.tags.join(" · ")].filter(Boolean).join(" — "),
            image: group.image,
          }))
        : feature.items.map((item) => ({
            title: item.title,
            text: item.description,
            ...("image" in item ? { image: item.image, crop: item.crop } : {}),
          }));

    body = (
      <>
        {feature.kind === "situations" && feature.copy ? (
          <p className="mt-2 text-[10px] leading-[1.5] text-ink-soft">{feature.copy}</p>
        ) : null}
        <div className="mt-4 grid grid-cols-2 gap-2">
          {cards.map((card, index) => (
            <div key={index} className="min-w-0 rounded-lg bg-[#f3f6f9] p-2">
              {card.image ? (
                <Photo src={card.image} crop={card.crop} className="mb-2 aspect-[3/2] rounded-md" />
              ) : null}
              <p className="text-[11px] leading-[1.25]">{card.title || "Title"}</p>
              <p className="mt-0.5 text-[8px] leading-[1.45] text-ink-soft">{card.text}</p>
            </div>
          ))}
        </div>
        {"stats" in feature ? (
          <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {feature.stats.map((stat, index) => (
              <div key={index}>
                <dt className="text-[16px] font-light">{stat.value}</dt>
                <dd className="text-[8px] text-ink-soft">{stat.label}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </>
    );
  }

  return (
    <div className={lightPanel}>
      <PreviewIntro
        eyebrow={feature.eyebrow}
        heading={feature.title[0]}
        accent={feature.title[1]}
      />
      {body}
    </div>
  );
}

/** The picture of the chosen design. One the site can't show is left out, such as a half-typed link. */
function currentPicture(form: ServiceFormState) {
  const cover = serviceCover(form);
  return {
    cover: cover && isSiteImage(cover.src) ? cover : undefined,
    art: form.cardStyle === "art" && isSiteImage(form.art.src) ? form.art.src : "",
  };
}

/** The picture at the top of the service's page. */
function Picture({ form, className }: { form: ServiceFormState; className: string }) {
  const { cover, art } = currentPicture(form);
  return (
    <ServiceVisual
      service={{
        tone: form.tone,
        art,
        ...(cover ? { cover } : {}),
      }}
      bordered={false}
      sizes="320px"
      className={cn("group", className)}
      artClassName="top-[45%] left-[70%] w-[64%] -translate-x-1/2 -translate-y-1/2"
    />
  );
}

/** The most different shapes the card takes, drawn with the site's own components. */
function CardPreview({ form }: { form: ServiceFormState }) {
  const { cover, art } = currentPicture(form);

  return (
    <div className="mx-auto flex max-w-[420px] flex-col gap-4">
      {cover || art ? null : (
        <p className="text-[12px] text-white/60">
          {form.cardStyle === "cover" ? "Add the card photo" : "Add the floating image"} to see it
          here.
        </p>
      )}
      <figure className="flex flex-col gap-1.5">
        <figcaption className="text-[12px] text-white/60">Homepage</figcaption>
        <div className="group relative isolate aspect-[1.8] overflow-hidden rounded-lg bg-[#05070C]">
          {cover ? (
            <ServiceCover cover={cover} tone={form.tone} sizes="420px" withText />
          ) : (
            <>
              <div
                className="absolute inset-0"
                style={{ backgroundImage: serviceSurfaces[form.tone] }}
              />
              {art ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={art}
                  alt=""
                  className={cn(
                    "float-soft absolute top-[7%] right-[3%] h-[62%] w-[32%] object-contain",
                    artBlend(art),
                  )}
                />
              ) : null}
            </>
          )}
          <p className="absolute top-[8%] left-[5%] max-w-[60%] text-[15px] leading-[1.2] tracking-[-0.02em] text-white">
            {form.title || "Service name"}
          </p>
          <ul className="absolute right-[4%] bottom-[7%] left-[4%] flex flex-wrap justify-end gap-1">
            {form.chips.map((chip) => (
              <li
                key={chip}
                className={cn(
                  "rounded-full border px-1.5 py-1 text-[8px] leading-none text-white backdrop-blur-[6px]",
                  cover ? "border-white/50 bg-navy/60" : "border-white bg-black/30",
                )}
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>
      </figure>
      <figure className="flex flex-col gap-1.5">
        <figcaption className="text-[12px] text-white/60">Top of the service page</figcaption>
        <Picture form={form} className="aspect-[7/8] w-3/5 rounded-lg" />
      </figure>
    </div>
  );
}
