import type { CSSProperties } from "react";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { darkCardStyle } from "@/components/ui/service-surfaces";
import { whatsappHref, wechatId } from "@/lib/content/contact";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { SectionIntro, shellClass, twoLine } from "./primitives";

type BookConsultSectionProps = {
  title: [string, string];
  copy: string;
  /** Service pre-selected in the form ("Not sure yet" when left out). */
  service?: string;
  serviceOptions?: readonly string[];
  submitLabel?: string;
  /** Desktop width of the intro column and gap before the form (Figma layout). */
  introWidth?: number;
  gap?: number;
  className?: string;
};

export function BookConsultSection({
  title,
  copy,
  service = "Not sure yet",
  serviceOptions,
  submitLabel = "Book a call",
  introWidth,
  gap,
  className,
}: BookConsultSectionProps) {
  const customLayout = introWidth != null && gap != null;
  const layoutStyle = customLayout
    ? ({
        "--consult-intro-width": `${introWidth}px`,
        "--consult-gap": `${gap}px`,
      } as CSSProperties)
    : undefined;

  return (
    <section id="book" aria-label="Book a consult" className={cn("bg-white", className)}>
      <div
        className={cn(
          shellClass,
          "bg-sweep flex flex-col gap-12 overflow-hidden rounded-[24px] px-4 py-20 sm:px-8 sm:py-24 lg:flex-row lg:items-start lg:px-[max(72px,calc((100%_-_1296px)/2))] lg:py-[112px]",
          customLayout ? "lg:gap-[var(--consult-gap)]" : "lg:gap-[72px]",
        )}
        style={layoutStyle}
      >
        <div
          className={cn(
            "flex flex-col gap-6 px-1 lg:shrink-0",
            customLayout ? "lg:w-[var(--consult-intro-width)]" : "lg:w-[480px] xl:w-[588px]",
          )}
        >
          <SectionIntro
            eyebrow="Book a consult"
            title={twoLine(...title)}
            copy={copy}
            tone="dark"
            gapClassName="gap-6"
            headingGapClassName="gap-6"
            copyClassName="text-body"
          />

          <Reveal offset={40} delay={0.2}>
            <div className="flex flex-col gap-3 border-t border-white/[0.12] pt-6">
              <p className="text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-white">
                Prefer to chat?
              </p>
              <ul className="flex flex-col gap-3 text-copy text-[#eaeaea]">
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="whitespace-pre transition-colors hover:text-accent"
                  >
                    {"WhatsApp  +852 5999 1089"}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="transition-colors hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </li>
                <li>WeChat ID: {wechatId}</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal offset={60} delay={0.1} className="min-w-0 flex-1">
          <div
            className="relative overflow-hidden rounded-[24px]"
            style={darkCardStyle("form")}
          >
            <ContactForm
              variant="consult"
              defaultService={service}
              serviceOptions={serviceOptions}
              submitLabel={submitLabel}
              className="border-white/[0.12] bg-transparent backdrop-blur-none hover:border-white/[0.18]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
