import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ServiceDetailHero,
  ServiceDetailHeroSkeleton,
} from "@/components/sections/services/detail/ServiceDetailHero";
import { ServiceFeatureSection } from "@/components/sections/services/detail/ServiceFeatureSection";
import { BookConsultSection } from "@/components/sections/shared/BookConsultSection";
import { FaqBlock } from "@/components/sections/shared/FaqBlock";
import {
  ChecklistPanel,
  ProcessPanel,
  StatementPoints,
  TestimonialPanel,
} from "@/components/sections/shared/PanelSections";
import {
  PairsWellWith,
  SelectedWork,
} from "@/components/sections/shared/ServiceBlocks";
import { getAllProjects } from "@/lib/data";
import {
  getServiceDetail,
  serviceDetails,
} from "@/lib/content/service-details";
import { services } from "@/lib/content/services";
import { createMetadata } from "@/lib/seo";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceDetails.map((detail) => ({ slug: detail.id }));
}

function resolve(slug: string) {
  const service = services.find((item) => item.id === slug);
  const detail = getServiceDetail(slug);
  return service && detail ? { service, detail } : null;
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const match = resolve(slug);

  if (!match) {
    return createMetadata({
      title: "Service not found",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return createMetadata({
    title: match.service.title,
    description: match.detail.hero.copy,
    path: `/services/${slug}`,
  });
}

/**
 * The URL slug is read inside a Suspense boundary, so every service link shares one instant
 * App Shell (the hero panel skeleton) and the service content streams in after navigation.
 */
export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  return (
    <Suspense fallback={<ServiceDetailHeroSkeleton />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const match = resolve(slug);

  if (!match) {
    notFound();
  }

  const { service, detail } = match;
  const projects = await getAllProjects();

  return (
    <div className="font-inter">
      <ServiceDetailHero service={service} detail={detail} />

      <StatementPoints
        statement={detail.why.statement}
        muted={detail.why.muted}
        points={detail.why.points}
        statementMaxWidth={detail.why.maxWidth}
      />

      <ChecklistPanel
        copy={detail.included.copy}
        items={detail.included.items}
      />

      <ServiceFeatureSection feature={detail.feature} />

      <ProcessPanel
        title={detail.process.title}
        pill={detail.process.pill}
        steps={detail.process.steps}
      />

      <SelectedWork
        title={detail.selectedWork.title}
        linkLabel={detail.selectedWork.linkLabel}
        limit={detail.selectedWork.limit}
        cases={detail.selectedWork.cases}
        category={detail.workCategory}
        projects={projects}
      />

      <TestimonialPanel quote={detail.testimonial} />

      <FaqBlock faqs={detail.faqs} padBottom="lg" />

      <PairsWellWith note={detail.pairs.note} pairs={detail.pairs.items} />

      <BookConsultSection
        title={detail.consult.title}
        copy={detail.consult.copy}
        service={detail.consult.service}
        submitLabel={detail.consult.button}
        introWidth={detail.consult.introWidth}
        gap={detail.consult.gap}
      />
    </div>
  );
}
