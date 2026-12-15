import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { HeroArt, HeroDrop, HeroRise } from "@/components/ui/HeroMotion";
import { TextReveal } from "@/components/ui/TextReveal";
import { cn } from "@/lib/utils";
import { Breadcrumbs, accentDark, h1Class, type Crumb } from "./primitives";

type Chip = { index: string; label: string; href: string };

type HeroArt = { src: string; size: number; rotate?: number };

type CenteredHeroProps = {
  crumbs: Crumb[];
  title: [string, string];
  copy: ReactNode;
  chips?: Chip[];
  link?: { label: string; href: string; tone?: "accent" | "white" };
  /** Glass objects either side of the copy; positions match the 1392px Figma frame. */
  art?: { left: HeroArt; right: HeroArt };
  ariaLabel: string;
};

export function CenteredHero({
  crumbs,
  title,
  copy,
  chips,
  link,
  art,
  ariaLabel,
}: CenteredHeroProps) {
  return (
    <section
      id="top"
      aria-label={ariaLabel}
      className="bg-hero-sweep relative isolate mx-auto mt-4 w-[calc(100%-2rem)] overflow-hidden rounded-[24px] sm:mt-7 sm:w-[97%]"
    >
      {art ? (
        <>
          <HeroArt
            delay={0.3}
            className="pointer-events-none absolute left-[48px] top-[356px] hidden mix-blend-screen xl:block"
          >
            <div className="float-soft">
              <Image
                src={art.left.src}
                alt=""
                width={art.left.size}
                height={art.left.size}
                priority
                style={{
                  width: art.left.size,
                  height: art.left.size,
                  transform: `rotate(${art.left.rotate ?? 0}deg)`,
                }}
                className="object-contain"
              />
            </div>
          </HeroArt>
          <HeroArt
            delay={0.4}
            className="pointer-events-none absolute right-[36px] top-[392px] hidden mix-blend-screen xl:block"
          >
            <div className="float-soft" style={{ animationDelay: "-3s" }}>
              <Image
                src={art.right.src}
                alt=""
                width={art.right.size}
                height={art.right.size}
                priority
                style={{
                  width: art.right.size,
                  height: art.right.size,
                  transform: `rotate(${art.right.rotate ?? 0}deg)`,
                }}
                className="object-contain"
              />
            </div>
          </HeroArt>
        </>
      ) : null}

      <div className="relative mx-auto flex max-w-[1150px] flex-col items-center gap-7 px-5 pt-32 pb-20 text-center sm:px-6 sm:pt-40 lg:pt-[168px] lg:pb-[104px]">
        <HeroDrop>
          <Breadcrumbs items={crumbs} />
        </HeroDrop>

        <TextReveal
          as="h1"
          trigger="mount"
          delay={0.1}
          stagger={0.016}
          segments={[
            { text: title[0] },
            { text: "", break: true },
            { text: title[1], accent: true },
          ]}
          accentClassName={accentDark}
          className={h1Class}
        />

        <HeroRise
          delay={0.3}
          className="max-w-[600px] text-copy-lg font-light text-[#dce3ea]"
        >
          {copy}
        </HeroRise>

        {chips ? (
          <ul className="flex flex-wrap justify-center gap-x-2 gap-y-[10px] pt-3 text-[14px] font-medium leading-[1.45] lg:flex-nowrap">
            {chips.map((chip, index) => (
              <li key={chip.href} className="shrink-0">
                <HeroRise delay={0.4 + index * 0.05}>
                  <Link
                    href={chip.href}
                    className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.12] bg-white/[0.07] px-4 py-[10px] backdrop-blur-[12px] transition-[transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/60 hover:bg-white/[0.1] hover:shadow-[0_10px_24px_-12px_rgba(1,162,255,0.6)] active:translate-y-0 active:scale-[0.97] motion-reduce:transition-none"
                  >
                    <span className="tabular-nums text-[#9ad6ff] transition-colors duration-300 group-hover:text-accent">
                      {chip.index}
                    </span>
                    <span className="text-white">{chip.label}</span>
                  </Link>
                </HeroRise>
              </li>
            ))}
          </ul>
        ) : null}

        {link ? (
          <HeroRise delay={0.7}>
            <Link
              href={link.href}
              className={cn(
                "group inline-flex items-center gap-2 text-[14px] font-medium leading-[1.45] transition-colors",
                link.tone === "white"
                  ? "text-white hover:text-accent"
                  : "text-accent hover:text-white",
              )}
            >
              {link.label}
              <span
                aria-hidden
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </HeroRise>
        ) : null}
      </div>
    </section>
  );
}
