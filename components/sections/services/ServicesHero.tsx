import Image from "next/image";
import Link from "next/link";
import { BorderBeam } from "@/components/ui/BorderBeam";
import { services } from "@/lib/content/services";

export function ServicesHero() {
  return (
    <section
      id="top"
      className="relative isolate mx-auto mt-4 w-[calc(100%-2rem)] overflow-hidden rounded-[24px] bg-navy sm:mt-6 sm:w-[97%]"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "radial-gradient(696px 325.8px at 50% 36.2px, rgba(27, 77, 125, 0.45), rgba(27, 77, 125, 0))",
        }}
      />

      {/* Glass objects: positions, sizes and tilt measured from the Figma frame (1392px wide). */}
      <div className="hero-enter pointer-events-none absolute left-[48px] top-[356px] hidden size-[218px] items-center justify-center [animation-delay:300ms] xl:flex">
        <div aria-hidden className="-rotate-[14deg]">
          <Image
            src="/images/services/hero-lightbulb.png"
            alt=""
            width={180}
            height={180}
            priority
            className="size-[180px] object-contain drop-shadow-[0_20px_30px_rgba(1,153,255,0.25)]"
          />
        </div>
      </div>

      <div className="hero-enter pointer-events-none absolute right-[36px] top-[392px] hidden size-[160px] [animation-delay:360ms] xl:block">
        <div
          aria-hidden
          className="absolute left-[-21.72px] top-[-21.72px] flex size-[203.45px] items-center justify-center"
        >
          <div className="rotate-[19.04deg]">
            <Image
              src="/images/services/hero-microphone.png"
              alt=""
              width={160}
              height={160}
              priority
              className="size-[160px] object-contain drop-shadow-[0_20px_30px_rgba(1,153,255,0.25)]"
            />
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1150px] flex-col items-center gap-7 px-6 pt-32 pb-20 text-center sm:pt-40 lg:pt-[168px] lg:pb-[104px]">
        <span className="eyebrow-pill-gradient hero-enter relative inline-flex h-6 w-[130px] items-center justify-center rounded-full border border-white/[0.16] bg-[#0B1A26] text-[10px] font-semibold uppercase tracking-[0.1em] text-mist shadow-[0_0_20px_-6px_rgba(1,156,254,0.45)] [animation-delay:40ms]">
          <span className="relative z-10">Services</span>
          <BorderBeam duration={6} />
        </span>

        <h1 className="hero-enter text-balance text-[2.25rem] font-normal leading-none tracking-[-0.04em] text-white [animation-delay:90ms] sm:text-[3rem] md:text-[3.625rem] lg:text-display">
          Everything a sci-tech brand needs,
          <br />
          <em className="italic text-accent">in one partner team.</em>
        </h1>

        <p className="hero-enter max-w-[600px] text-copy-lg font-light text-body [animation-delay:150ms]">
          Five service areas plus one custom co-creation stream. Start with a single project, a
          monthly retainer, or a plan we design together.
        </p>

        <ul className="hero-enter flex max-w-[620px] flex-wrap justify-center gap-x-2 gap-y-[10px] pt-3 text-[14px] font-medium leading-[1.45] [animation-delay:210ms]">
          {services.map((service) => (
            <li key={service.id}>
              <Link
                href={`#${service.id}`}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.12] bg-white/[0.07] px-4 py-[10px] backdrop-blur-[12px] transition-colors hover:border-accent/60 hover:bg-white/[0.1]"
              >
                <span className="tabular-nums text-accent">{service.index}</span>
                <span className="text-white">{service.title}</span>
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#situations"
          className="hero-enter whitespace-pre text-[14px] font-medium leading-[1.45] text-accent transition-colors hover:text-white [animation-delay:280ms]"
        >
          {"Not sure where to start?  →"}
        </Link>
      </div>
    </section>
  );
}
