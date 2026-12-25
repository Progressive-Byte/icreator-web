import { getT } from "@/lib/i18n/server";
import {
  AllianceTeamSection,
  GrowCareSection,
  LanguagesSection,
  PlansSection,
} from "@/components/sections/how-we-work/HowWeWorkSections";
import { BookConsultSection } from "@/components/sections/shared/BookConsultSection";
import { CenteredHero } from "@/components/sections/shared/CenteredHero";
import { FaqBlock } from "@/components/sections/shared/FaqBlock";
import { ProcessPanel } from "@/components/sections/shared/PanelSections";
import { howWeWorkHeroArt, toHowWeWorkChips } from "@/lib/content/how-we-work-content";
import { toServiceOptions } from "@/lib/content/services-content";
import { getHowWeWorkContent, getServiceEntries } from "@/lib/data";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";

export const generateMetadata = () =>
  createLocalizedMetadata({
  title: "How we work",
  description:
    "Monthly Alliance plans or customised growth co-creation. One project lead and a fixed cross-functional team work through eight clear stages with you.",
  path: "/how-we-work",
});

export default async function HowWeWorkPage() {
  const t = await getT();
  const [content, services] = await Promise.all([
    getHowWeWorkContent(),
    getServiceEntries(),
  ]);
  const serviceOptions = toServiceOptions(services);

  return (
    <>
      <CenteredHero
        ariaLabel={t("How we work")}
        crumbs={[{ label: t("Home"), href: "/" }, { label: t("How we work") }]}
        title={[content.hero.heading, content.hero.accent]}
        copy={content.hero.copy}
        chips={toHowWeWorkChips(content)}
        link={{ label: content.hero.linkLabel, href: content.hero.linkHref, tone: "white" }}
        art={{
          left: { src: howWeWorkHeroArt.left.src, size: 180, rotate: -14 },
          right: { src: howWeWorkHeroArt.right.src, size: 160 },
        }}
      />

      <PlansSection content={content.plans} />
      <AllianceTeamSection content={content.alliance} />

      <ProcessPanel
        id="process"
        eyebrow={content.process.eyebrow}
        title={[content.process.heading, content.process.accent]}
        pill={content.process.pill}
        steps={content.process.steps}
        perRow={4}
        accentCount={4}
        className="scroll-mt-28"
      />

      <GrowCareSection content={content.growCare} />

      <LanguagesSection content={content.languages} />

      <FaqBlock
        faqs={content.faq.items}
        eyebrow={content.faq.eyebrow}
        title={[content.faq.heading, content.faq.accent]}
        copy={content.faq.copy}
      />

      <BookConsultSection
        title={[content.consult.heading, content.consult.accent]}
        copy={content.consult.copy}
        service={content.consult.service}
        serviceOptions={serviceOptions}
        submitLabel={content.consult.button}
        className="pb-6"
      />
    </>
  );
}
