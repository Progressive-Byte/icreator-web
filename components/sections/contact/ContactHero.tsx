import { getT } from "@/lib/i18n/server";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { TextReveal } from "@/components/ui/TextReveal";
import { ContactForm } from "./ContactForm";
import type { ContactPageContent } from "@/types";
import { twoLine } from "../shared/primitives";
import { DirectContact } from "./DirectContact";

export async function ContactHero({
  content,
  serviceOptions,
}: {
  content: ContactPageContent;
  serviceOptions?: readonly string[];
}) {
  const t = await getT();
  const { hero, form, direct } = content;

  return (
    <section
      id="top"
      aria-label={t("Contact")}
      className="relative isolate mx-auto mt-4 flex w-shell flex-col gap-12 overflow-hidden rounded-[24px] bg-hero-sweep px-4 pt-32 pb-4 sm:mt-7 sm:px-8 sm:pb-8 sm:pt-40 lg:gap-[72px] lg:px-[max(72px,calc((100%_-_1250px)/2))] lg:pt-[168px] lg:pb-[72px]"
    >
      <div className="flex flex-col items-center gap-7 px-2 text-center">
        <span className="hero-drop relative inline-flex items-start rounded-full border border-white/[0.16] bg-navy-deep px-[14px] py-[6px]">
          <span className="text-[11px] font-medium uppercase leading-none tracking-[0.16em] text-mist">
            {hero.eyebrow}
          </span>
          <BorderBeam duration={6} />
        </span>

        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.1}
          stagger={0.016}
          segments={twoLine(hero.heading, hero.accent)}
          accentClassName={"italic text-accent"}
          className={
            "text-balance text-[2.5rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3.5rem] lg:text-display"
          }
        />

        <p className="hero-enter max-w-[560px] text-copy-lg font-light text-body [animation-delay:300ms]">
          {hero.paragraph}
        </p>
      </div>

      <div className="hero-enter flex flex-col items-stretch gap-6 [animation-delay:450ms] lg:flex-row lg:items-start">
        <ContactForm
          serviceOptions={serviceOptions}
          title={form.heading}
          intents={form.topics}
          timeframes={form.timeframes}
          submitLabel={form.buttonLabel}
          directEmail={direct.email}
        />

        <DirectContact content={direct} />
      </div>
    </section>
  );
}
