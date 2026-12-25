import { getT } from "@/lib/i18n/server";
import { Fragment } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { WhyCards } from "@/components/sections/WhyCards";
import { twoLine } from "@/components/sections/shared/primitives";
import type { HomepageContent } from "@/types";

export async function WhySection({ content }: { content: HomepageContent["why"] }) {
  const t = await getT();
  // The label is in capitals, except the brand name's lowercase "i".
  const [beforeName, ...afterName] = content.eyebrow.split("iCreator");

  return (
    <section
      id="about"
      aria-label={t("Why iCreator")}
      className="relative isolate overflow-x-clip bg-white"
    >
      <div className="mx-auto w-shell pt-20 pb-24 sm:pt-24 lg:pt-[120px] lg:pb-[128px]">
        <div className="mx-auto flex max-w-[1000px] flex-col items-center px-6 text-center">
          <Reveal offset={40}>
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-ink-muted">
              {beforeName}
              {afterName.map((text, index) => (
                <Fragment key={index}>
                  <span className="normal-case">i</span>Creator{text}
                </Fragment>
              ))}
            </p>
          </Reveal>

          <TextReveal
            as="h2"
            delay={0.1}
            stagger={0.012}
            segments={twoLine(content.heading, content.accent)}
            accentClassName="italic text-[#0A8FE8]"
            className="mt-2 text-balance text-[2.5rem] font-normal leading-[1.0] tracking-[-0.03em] text-ink sm:text-[3.5rem] lg:text-[4.5rem]"
          />
        </div>

        <WhyCards content={content} />
      </div>
    </section>
  );
}
