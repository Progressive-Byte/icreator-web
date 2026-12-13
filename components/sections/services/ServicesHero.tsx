import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { TextReveal } from "@/components/ui/TextReveal";
import { services } from "@/lib/content/services";

export function ServicesHero() {
  return (
    <section
      id="top"
      className="relative isolate mx-auto mt-4 w-[calc(100%-2rem)] overflow-hidden rounded-[24px] bg-navy sm:mt-6 sm:w-[calc(100%-3rem)]"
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
      <Reveal
        offset={40}
        delay={0.5}
        trigger="mount"
        className="pointer-events-none absolute left-[48px] top-[356px] hidden size-[218px] items-center justify-center xl:flex"
      >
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
      </Reveal>

      <Reveal
        offset={40}
        delay={0.6}
        trigger="mount"
        className="pointer-events-none absolute right-[36px] top-[392px] hidden size-[160px] xl:block"
      >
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
      </Reveal>

      <div className="relative mx-auto flex max-w-[1150px] flex-col items-center gap-7 px-6 pt-32 pb-20 text-center sm:pt-40 lg:pt-[168px] lg:pb-[104px]">
        <Reveal offset={20} trigger="mount">
          <nav aria-label="Breadcrumb" className="flex gap-2 text-[14px] leading-[1.45]">
            <Link href="/" className="text-body transition-colors hover:text-white">
              Home
            </Link>
            <span aria-hidden className="text-ink-muted">
              /
            </span>
            <span aria-current="page" className="text-white">
              Services
            </span>
          </nav>
        </Reveal>

        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.15}
          stagger={0.012}
          segments={[
            { text: "Everything a sci-tech brand needs," },
            { text: "", break: true },
            { text: "in one partner team.", accent: true },
          ]}
          className="text-balance text-[2.25rem] font-normal leading-none tracking-[-0.04em] text-white sm:text-[3rem] md:text-[3.625rem] lg:text-display"
        />

        <Reveal offset={40} delay={0.3} trigger="mount">
          <p className="max-w-[600px] text-copy-lg font-light text-body">
            Five service areas plus one custom co-creation stream. Start with a single project, a
            monthly retainer, or a plan we design together.
          </p>
        </Reveal>

        <Reveal offset={40} delay={0.42} trigger="mount">
          <ul className="flex max-w-[620px] flex-wrap justify-center gap-x-2 gap-y-[10px] pt-3 text-[14px] font-medium leading-[1.45]">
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
        </Reveal>

        <Reveal offset={40} delay={0.52} trigger="mount">
          <Link
            href="#situations"
            className="whitespace-pre text-[14px] font-medium leading-[1.45] text-accent transition-colors hover:text-white"
          >
            {"Not sure where to start?  →"}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
