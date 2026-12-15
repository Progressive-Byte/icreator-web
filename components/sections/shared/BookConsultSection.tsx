import { ContactForm } from "@/components/sections/contact/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { whatsappHref, wechatId } from "@/lib/content/contact";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { SectionIntro, darkCardBackground, shellClass, twoLine } from "./primitives";

type BookConsultSectionProps = {
  title: [string, string];
  copy: string;
  /** Service pre-selected in the form ("Not sure yet" when left out). */
  service?: string;
  submitLabel?: string;
  className?: string;
};

export function BookConsultSection({
  title,
  copy,
  service = "Not sure yet",
  submitLabel = "Book a call",
  className,
}: BookConsultSectionProps) {
  return (
    <section id="book" aria-label="Book a consult" className={cn("bg-white", className)}>
      <div
        className={cn(
          shellClass,
          "bg-sweep flex flex-col gap-12 overflow-hidden rounded-[24px] px-4 py-20 sm:px-8 sm:py-24 lg:flex-row lg:items-start lg:gap-[72px] lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:py-[112px]",
        )}
      >
        <div className="flex flex-col gap-10 px-1 lg:w-[480px] lg:shrink-0 xl:w-[588px]">
          <SectionIntro eyebrow="Book a consult" title={twoLine(...title)} copy={copy} tone="dark" />

          <Reveal offset={40} delay={0.2}>
            <div className="flex flex-col gap-4 border-t border-white/[0.12] pt-8">
              <p className="text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-[#dce3ea]">
                Prefer to chat?
              </p>
              <ul className="flex flex-col gap-2 text-copy text-white">
                <li>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="whitespace-pre transition-colors hover:text-accent"
                  >
                    {"WhatsApp  +852 0000 0000"}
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
            className="relative overflow-hidden rounded-[24px] shadow-[0_30px_60px_-30px_rgba(3,13,20,0.6)]"
            style={{ backgroundImage: darkCardBackground(0.55) }}
          >
            <ContactForm
              variant="consult"
              defaultService={service}
              submitLabel={submitLabel}
              className="border-white/[0.07] bg-transparent backdrop-blur-none hover:border-white/[0.14]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
