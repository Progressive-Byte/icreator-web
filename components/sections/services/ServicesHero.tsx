import { CenteredHero } from "@/components/sections/shared/CenteredHero";
import type { ServiceEntry } from "@/types";

export function ServicesHero({ services }: { services: ServiceEntry[] }) {
  return (
    <CenteredHero
      ariaLabel="Services"
      crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      title={["Everything a sci-tech brand needs,", "in one partner team."]}
      copy="Five service areas plus one custom co-creation stream. Start with a single project, a monthly retainer, or a plan we design together."
      chips={services.map((service) => ({
        index: service.index,
        label: service.title,
        href: `/services/${service.id}`,
      }))}
      link={{ label: "Not sure where to start?", href: "#situations", tone: "soft" }}
      art={{
        left: {
          src: "/images/services/brand-strategy-art.png",
          size: 180,
          rotate: 10,
          className: "left-[65px] top-[385.74px]",
        },
        right: {
          src: "/images/services/pr-reputation-art.png",
          size: 160,
          rotate: -12,
          className: "right-[50.88px] top-[410.38px]",
        },
      }}
    />
  );
}
