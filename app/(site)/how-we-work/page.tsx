import type { Metadata } from "next";
import {
  AllianceTeamSection,
  GrowCareSection,
  LanguagesSection,
  PlansSection,
} from "@/components/sections/how-we-work/HowWeWorkSections";
import { BookConsultSection } from "@/components/sections/shared/BookConsultSection";
import { CenteredHero } from "@/components/sections/shared/CenteredHero";
import { FaqBlock } from "@/components/sections/shared/FaqBlock";
import { ProcessPanel, StatementPoints } from "@/components/sections/shared/PanelSections";
import { howWeWorkFaqs, jumpLinks, responseLevels, stages } from "@/lib/content/how-we-work";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "How we work",
  description:
    "Monthly Alliance plans or customised growth co-creation. One project lead and a fixed cross-functional team work through eight clear stages with you.",
  path: "/how-we-work",
});

export default function HowWeWorkPage() {
  return (
    <>
      <CenteredHero
        ariaLabel="How we work"
        crumbs={[{ label: "Home", href: "/" }, { label: "How we work" }]}
        title={["One lead, one fixed team,", "from brief to review."]}
        copy="Start with a monthly Alliance plan or go straight to customised growth co-creation. One project lead and a fixed cross-functional team work through clear stages with you."
        chips={jumpLinks.map((link, index) => ({
          index: String(index + 1).padStart(2, "0"),
          label: link.label,
          href: `#${link.id}`,
        }))}
        link={{ label: "Prefer to talk it through?", href: "#book", tone: "white" }}
        art={{
          left: { src: "/images/services/growth-co-creation-art.png", size: 180, rotate: -14 },
          right: { src: "/images/services/content-system-art.png", size: 160 },
        }}
      />

      <PlansSection />
      <AllianceTeamSection />

      <ProcessPanel
        id="process"
        title={["Eight stages,", "from first call to review."]}
        pill="Timelines assume on-time material and approvals"
        steps={stages}
        perRow={4}
        accentCount={4}
        className="scroll-mt-28"
      />

      <GrowCareSection />

      <StatementPoints
        id="response"
        statement="Clear priorities, not empty promises."
        muted="Service hours are 09:00–19:00 on business days, and every request is handled by level."
        points={responseLevels}
        className="scroll-mt-28"
      />

      <LanguagesSection />

      <FaqBlock faqs={howWeWorkFaqs} />

      <BookConsultSection
        title={["Not sure which", "way to start?"]}
        copy="Tell us your goals and timeline. A project lead replies within one working day."
        className="pb-6"
      />
    </>
  );
}
