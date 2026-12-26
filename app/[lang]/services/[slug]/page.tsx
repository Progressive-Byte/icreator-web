import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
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
import { serviceDetails } from "@/lib/content/service-details";
import { getAllProjects, getServicePageData } from "@/lib/data";
import { localizeHref } from "@/lib/i18n/config";
import { createLocalizedMetadata } from "@/lib/i18n/metadata";
import { getLocale } from "@/lib/i18n/server";

type ServiceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return serviceDetails.map((detail) => ({ slug: detail.id }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const data = await getServicePageData(slug);

  if (!data) {
    return createLocalizedMetadata({
      title: "Service not found",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return createLocalizedMetadata({
    title: data.entry.title,
    description: data.detail.hero.copy,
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
  const data = await getServicePageData(slug);

  if (!data) {
    notFound();
  }

  const { entry: service, detail, entries: services, serviceOptions } = data;

  // Another page stands in for this one (Services → Settings in the admin).
  if (service.href !== `/services/${slug}`) {
    redirect(localizeHref(service.href, await getLocale()));
  }

  const projects = await getAllProjects();

  return (
    <div>
      <ServiceDetailHero service={service} detail={detail} />

      <StatementPoints
        statement={detail.why.statement}
        muted={detail.why.muted}
        points={detail.why.points}
        statementMaxWidth={detail.why.maxWidth}
      />

      <ChecklistPanel
        eyebrow={detail.included.eyebrow || undefined}
        title={detail.included.title}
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

      <PairsWellWith note={detail.pairs.note} pairs={detail.pairs.items} services={services} />

      <BookConsultSection
        title={detail.consult.title}
        copy={detail.consult.copy}
        service={detail.consult.service}
        serviceOptions={serviceOptions}
        submitLabel={detail.consult.button}
        introWidth={detail.consult.introWidth}
        gap={detail.consult.gap}
      />
    </div>
  );
}
