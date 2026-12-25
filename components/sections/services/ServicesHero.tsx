import { getT } from "@/lib/i18n/server";
import { CenteredHero } from "@/components/sections/shared/CenteredHero";
import type { ServiceEntry, ServicesPageContent } from "@/types";

export async function ServicesHero({
  content,
  services,
  linksToSituations,
}: {
  content: ServicesPageContent["hero"];
  services: ServiceEntry[];
  linksToSituations: boolean;
}) {
  const t = await getT();
  return (
    <CenteredHero
      ariaLabel={t("Services")}
      crumbs={[{ label: t("Home"), href: "/" }, { label: t("Services") }]}
      title={[content.heading, content.accent]}
      copy={content.paragraph}
      chips={services.map((service) => ({
        index: service.index,
        label: service.title,
        href: `/services/${service.id}`,
      }))}
      link={
        content.linkLabel && linksToSituations
          ? { label: content.linkLabel, href: "#situations", tone: "soft" }
          : undefined
      }
      art={{
        left: {
          src: content.leftArt.src,
          size: 180,
          rotate: 10,
          className: "left-[65px] top-[385.74px]",
        },
        right: {
          src: content.rightArt.src,
          size: 160,
          rotate: -12,
          className: "right-[50.88px] top-[410.38px]",
        },
      }}
    />
  );
}
